// Secure Preload Script
// Note: We are not using contextBridge because strict internal functionality (webview comms) 
// relies on direct IPC listeners that the webview tag injects internally in older Electron versions,
// BUT with contextIsolation: true, we must be careful.
// Since we are loading third-party content, we cannot trust the window global.
// However, Electron's webview behavior with contextIsolation allows 'ipc-message' on host side
// regardless of preload if we use sendToHost.

const { ipcRenderer } = require('electron');

// --- Input Validation Helpers ---

function isValidBroadcastText(text) {
    if (typeof text !== 'string') return false;
    if (text.length > 10000) return false; // Hard limit
    return true;
}

function isValidScrollPercent(percent) {
    return typeof percent === 'number' && isFinite(percent) && percent >= 0 && percent <= 1;
}

// --- Logic ---

// Helper to find input
function findInput() {
    // Priority: 
    // 1. Selector for specific sites if known (optional refinement)
    // 2. textarea
    // 3. contenteditable

    // Specific checks can be added if generic ones fail

    const textareas = document.querySelectorAll('textarea');
    for (const ta of textareas) {
        if (ta.offsetParent !== null) { // visible
            return ta;
        }
    }

    const contentEditables = document.querySelectorAll('[contenteditable="true"]');
    for (const ce of contentEditables) {
        if (ce.offsetParent !== null) {
            return ce;
        }
    }

    return null;
}

// Receive broadcast
ipcRenderer.on('broadcast-message', (event, text) => {
    try {
        if (!isValidBroadcastText(text)) {
            console.warn('Prism: Invalid broadcast text received - blocked.');
            return;
        }

        const url = window.location.href;
        let el = null;

        // Site-specific selectors
        if (url.includes('claude.ai')) {
            el = document.querySelector('[contenteditable="true"]');
        } else if (url.includes('x.com')) {
            // Grok usually inside a div class or textarea. 
            // X.com (Twitter) often uses contenteditable divs for inputs now.
            el = document.querySelector('[contenteditable="true"]') || document.querySelector('textarea');
        } else {
            el = findInput();
        }

        if (el) {
            el.focus();

            // Robust text insertion
            if (document.execCommand) {
                // This is deprecated but works wonders for React/ProseMirror editors
                document.execCommand('selectAll', false, null);
                document.execCommand('insertText', false, text);
            } else {
                // Fallback
                if (el.tagName === 'TEXTAREA') {
                    const nativeTextAreaValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
                    nativeTextAreaValueSetter.call(el, text);
                } else {
                    el.innerText = text;
                }
                el.dispatchEvent(new Event('input', { bubbles: true }));
            }

            // Give time for UI to update before sending
            setTimeout(() => {
                // Generic Enter
                const enterEvents = [
                    new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }),
                    new KeyboardEvent('keypress', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }),
                    new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true })
                ];

                enterEvents.forEach(evt => el.dispatchEvent(evt));

                // Specific handling for Grok/Twitter/others if Enter doesn't work
                if (url.includes('x.com')) {
                    const sendBtn = document.querySelector('[data-testid="dmComposerSendButton"]') ||
                        document.querySelector('[aria-label="Send post"]') ||
                        document.querySelector('[data-testid="send-button"]');
                    if (sendBtn) sendBtn.click();
                }

            }, 100);
        } else {
            console.warn("Prism: No input found on " + url);
        }
    } catch (err) {
        console.error("Prism: Broadcast failed", err);
    }
});

// Scroll Sync - Sending
let isSyncing = false;

// We need capture: true to catch scroll events on internal divs (like chat containers)
window.addEventListener('scroll', (event) => {
    try {
        if (isSyncing) return;

        const target = event.target;
        let el = target;
        if (target === document) el = document.documentElement;

        // Site-specific overrides for detecting "main" scroller
        const url = window.location.href;
        let isMain = false;

        if (url.includes('gemini.google.com')) {
            // Gemini often uses a specific main aligned container or the body itself depending on view
            // We accept it if it's the document element OR looks like the main chat turn list
            isMain = el === document.documentElement ||
                el.tagName === 'MAIN' ||
                (el.classList && el.classList.contains('infinite-scroll-component')); // Common pattern

            // Fallback to heuristic if explicitly checking tags fails, but be more lenient
            if (!isMain) {
                isMain = (el.clientHeight && el.clientHeight > window.innerHeight * 0.3 && el.scrollHeight > el.clientHeight);
            }
        } else {
            // Generic Heuristic
            isMain = el === document.documentElement ||
                (el.clientHeight && el.clientHeight > window.innerHeight * 0.4 && el.scrollHeight > el.clientHeight);
        }

        if (isMain) {
            const percent = el.scrollTop / (el.scrollHeight - el.clientHeight);
            // Throttle slightly if needed, but for now direct send

            if (isValidScrollPercent(percent)) {
                ipcRenderer.sendToHost('scroll-sync', { percent });
            }
        }
    } catch (e) {
        // Silent catch for scroll errors to avoid log spam
    }
}, { capture: true, passive: true });

// Scroll Sync - Receiving
ipcRenderer.on('scroll-sync-command', (event, percent) => {
    try {
        if (typeof percent !== 'number' || !isFinite(percent)) return;

        isSyncing = true;

        // Attempt to scroll window first
        const h = document.documentElement;
        if (h.scrollHeight > h.clientHeight) {
            window.scrollTo(0, percent * (h.scrollHeight - h.clientHeight));
        }

        // Aggressive heuristic mainly, but let's prioritize "user-likely" containers for specific sites
        const url = window.location.href;
        let bestCandidate = null;

        if (url.includes('gemini.google.com')) {
            // Try to find the explicit main scroller for Gemini
            const multipleCandidates = document.querySelectorAll('main, .infinite-scroll-component');
            for (const c of multipleCandidates) {
                if (c.scrollHeight > c.clientHeight) {
                    bestCandidate = c;
                    break;
                }
            }
        }

        // Heuristic fallback if site-specific didn't find anything
        if (!bestCandidate) {
            const allElements = document.querySelectorAll('*');
            let maxScrollHeight = 0;

            for (const el of allElements) {
                // Must be scrollable
                if (el.scrollHeight > el.clientHeight && el.clientHeight > 0) {
                    // Basic visibility check
                    const style = window.getComputedStyle(el);
                    if (style.display !== 'none' && style.visibility !== 'hidden') {
                        // Geometry check: Match main content area traits
                        // 1. Width must be reliable (e.g. > 40% of window) to avoid sidebars
                        // 2. Height must be significant (e.g. > 40% of window) to avoid small boxes
                        if (el.clientWidth > window.innerWidth * 0.4 && el.clientHeight > window.innerHeight * 0.4) {
                            if (el.scrollHeight > maxScrollHeight) {
                                maxScrollHeight = el.scrollHeight;
                                bestCandidate = el;
                            }
                        }
                    }
                }
            }
        }

        if (bestCandidate) {
            bestCandidate.scrollTop = percent * (bestCandidate.scrollHeight - bestCandidate.clientHeight);
        }

        // Debounce/reset flag
        setTimeout(() => {
            isSyncing = false;
        }, 100);
    } catch (e) {
        console.warn('Prism: Scroll sync error', e);
        isSyncing = false;
    }
});

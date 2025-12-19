# Prism

Prism is a native macOS desktop application built with Electron that serves as a command center for multiple AI chatbots. It allows you to control and synchronize ChatGPT, Gemini, Claude, and Grok simultaneously.

## Features

-   **Multi-Chat Grid**: View and interact with 4 AI chatbots at once in a 2x2 grid.
-   **Dynamic Layouts**: Switch between "Grid (2x2)" and "Split (1x2)" views using the toolbar.
-   **App Toggles**: Show or hide specific chatbots to customize your workspace.
-   **Broadcast Messaging**: Type one message in the master input and broadcast it to all active chatbots simultaneously.
-   **Scroll Synchronization**: Scroll in one chat window, and the others will automatically scroll to match.
-   **Native macOS Integration**: Supports standard Edit menus (Copy, Paste, Select All) and keyboard shortcuts.

## Download & Install (App)

You don't need to be a developer to use Prism!

1.  **Download**: Go to the **[Releases](../../releases)** page on GitHub and download the latest `.zip` file (e.g., `Prism-macOS-arm64.zip`).
2.  **Install**: Unzip the file and drag **Prism.app** into your **Applications** folder.
3.  **Run**: Double-click `Prism` in your Applications folder.
> [!IMPORTANT]
> On the first run, you might need to Right-Click > Open if macOS prompts you about an unidentified developer.

## Development Setup

If you want to modify the code or build it yourself:

1.  **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed.
2.  **Clone/Download** this repository.
3.  **Install Dependencies**:
    ```bash
    npm install
    ```

## Usage

1.  **Start the Application**:
    ```bash
    npm start
    ```
    *(Or simply launch **Prism.app** from your Applications folder)*

2.  **Log In**: On the first run, you will see the login screens for each service. Please log in to your accounts for ChatGPT, Gemini, Claude, and X (Grok) within their respective windows.

    ![Prism Initial Login Screen](assets/prism_screenshot.png)

3.  **Broadcast**: 
    - Type your prompt in the footer text area.
    - Press `Enter` or click **Broadcast** to send.
4.  **Layouts**:
    - Click the **⊞** icon for the standard 4-screen grid.
    - Click the **⊟** icon for a side-by-side view.
    - Use the **App Buttons** (e.g., "ChatGPT", "Gemini") to hide/show specific windows. This is especially useful in Split mode to choose *which* two apps you want to compare.

## Troubleshooting

-   **"Broadcast didn't send"**: Ensure the chatbot is fully loaded and you are logged in. Some chatbots might require a manual click if the automated input script is blocked, though Prism attempts to handle most cases.
-   **"Scroll Sync feels jumpy"**: Prism uses a smart heuristic to find the main chat container. If you are scrolling a sidebar or a modal, it might not sync to the other main windows. Try scrolling the main chat area.

## Tech Stack

-   **Electron**: Desktop framework.
-   **Node.js**: Backend logic.
-   **Vanilla JS/CSS**: Lightweight frontend.

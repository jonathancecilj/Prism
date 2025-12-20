# Contributing to Prism

Welcome! 👋

First off, thanks for taking the time to contribute! Prism is a "vibecoded" project, which means we value creativity, utility, and simple, beautiful code. Whether you're fixing a bug, adding a new AI provider, or simply polishing the UI, we're happy to have you.

## Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**

### Installation
1.  **Fork** the repository on GitHub.
2.  **Clone** your fork locally:
    ```bash
    git clone https://github.com/YOUR-USERNAME/Prism.git
    cd Prism
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running Locally
To start the app in development mode:
```bash
npm start
```
This will launch the Electron window. You can use **cmd+option+i** within the app to open the Developer Tools.

## How to Contribute

1.  **Create a Branch**:
    ```bash
    git checkout -b feature/amazing-new-feature
    ```
2.  **Make Changes**: Write your code!
    - Keep it simple (Vanilla JS + Tailwind CSS).
    - Avoid adding heavy dependencies unless absolutely necessary.
3.  **Test**: Run `npm test` to ensure you haven't broken the basics.
4.  **Commit**:
    ```bash
    git commit -m "feat: add amazing new feature"
    ```
5.  **Push** to your fork:
    ```bash
    git push origin feature/amazing-new-feature
    ```
6.  **Open a Pull Request**: Go to the original Prism repository and open a PR. Describe what you did and why.

## Project Structure

-   `main.js`: Electron main process (window creation, system menus).
-   `preload.js`: Bridge between Electron and the web content (safe IPC, input logic).
-   `index.html`: The main UI (grid layout, sidebar, buttons).
-   `assets/`: Icons and images.

## Style Guide

-   **Code**: Clean, readable JavaScript. No TypeScript required (yet).
-   **CSS**: We use Tailwind CSS via CDN for simplicity in `index.html`.
-   **Vibe**: Premium, fast, and dark-mode first.

Happy Coding! 🚀

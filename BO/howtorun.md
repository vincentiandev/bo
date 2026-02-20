# How to Run This Project in VS Code

This project is a standalone web application built with HTML, TailwindCSS, and React (via CDN). It does not require Node.js, Webpack, or any complex build tools.

## Prerequisites

1.  **Visual Studio Code (VS Code)** installed on your computer.
2.  **"Live Server" Extension** for VS Code.

## Steps to Run

1.  **Open the Folder**:
    - Launch VS Code.
    - Go to `File` -> `Open Folder...` and select the folder containing these files.

2.  **Install Live Server (if not installed)**:
    - Click on the Extensions icon in the left sidebar (or press `Ctrl+Shift+X`).
    - Search for "Live Server" (by Ritwick Dey).
    - Click "Install".

3.  **Start the App**:
    - In the VS Code file explorer (left sidebar), right-click on `index.html`.
    - Select **"Open with Live Server"**.
    - Your default browser will automatically open and display the website.

## How to Edit Content

To make it easy for you to customize the text, pricing, and services:

1.  Open `app.js`.
2.  Look at the very top of the file for the `CONFIG` section.
3.  Edit the text inside the quotes to change the website content instantly.
    - Example: Change `name: "beard"` to `name: "MyBrand"`.
4.  Save the file (`Ctrl+S`), and the browser will auto-reload with your changes.

## Troubleshooting

-   **White Screen?**: Make sure you have an active internet connection, as the app loads React and TailwindCSS from online CDNs.
-   **Icons Missing?**: Ensure the internet connection is stable so the icon font can load.
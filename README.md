#  Klyro AI – AI Chatbot Using React

A modern, responsive AI chatbot frontend built using **React**. Klyro AI provides a clean, ChatGPT-style conversational interface where users can sign in, start new conversations, manage chat history, and interact with an AI model.

##  Project Overview

Klyro AI is a React-based single-page chatbot application designed to deliver a smooth and user-friendly AI chat experience.

The application includes a login page, interactive chat workspace, conversation sidebar, and message input area. It uses reusable React components and React Hooks for managing conversations, messages, and application state.

##  Features

- **User Login** – Login interface with name and 5-digit password validation.
- **AI Chat Interface** – Clean and modern conversational workspace.
- **New Chat** – Start a new conversation with one click.
- **Conversation History** – View previous conversations in the sidebar.
- **Rename Conversations** – Change conversation titles.
- **Delete Conversations** – Remove unwanted conversations.
- **Pin & Unpin Chats** – Keep important conversations at the top.
- **Voice Input** – Use browser speech recognition to enter messages.
- **File Attachment UI** – Attachment control in the message input area.
- **AI Model Display** – Displays the active model, GPT OSS 120B.
- **User Profile Menu** – Displays the signed-in user's name and account menu.
- **Responsive Interface** – Designed to work across different screen sizes.

##  Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| JSX | Component structure |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Hooks | State management |
| React Router | Navigation |
| Web Speech API | Voice input |
| Git & GitHub | Version control |
| Visual Studio Code | Code editor |

##  Application Preview

### Login Page
Users can enter their name and 5-digit password to access the chatbot workspace.

### Chat Workspace
The main interface provides a welcome screen, message input area, AI model information, and conversation sidebar.

### Conversation Management
Users can create, rename, delete, pin, and unpin conversations.

> Add your application screenshots to the repository and update the image paths below.

```markdown
![Klyro AI Login](screenshots/login.png)

![Klyro AI Chat Interface](screenshots/chat.png)
```

##  Project Structure

The application follows a component-based React architecture.

```text
Klyro-AI/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Sidebar.jsx
│   │   └── ConversationItem.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
│
├── package.json
├── index.html
└── README.md
```

*Note: Update this structure to match the actual folders and files in your repository.*

##  Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd Klyro-AI
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

Check the `scripts` section in `package.json` for the correct development command. For example, if your project uses Vite:

```bash
npm run dev
```

If it uses a different setup, use the corresponding command.

**5. Open in your browser**

Visit the local URL displayed in your terminal.

##  How to Use

1. Open the Klyro AI application.
2. Enter your name and 5-digit password.
3. Click the Login button.
4. Start a new conversation.
5. Type your question in the message input box.
6. Send your message using the send button.
7. Manage your conversations using the sidebar.
8. Use the microphone button for voice input.

##  Application Architecture

Klyro AI uses a component-based architecture:

- **Login Component:** Handles the login interface and input validation.
- **Sidebar Component:** Displays conversations and navigation controls.
- **ConversationItem Component:** Handles individual conversation actions.
- **Chat Area:** Displays messages and the chatbot welcome screen.
- **Message Input:** Provides text, attachment, voice, and send controls.
- **React State Management:** Keeps conversations, messages, titles, and pinned status synchronized.

##  Future Enhancements

Planned improvements include:

- Secure authentication with backend integration.
- Database integration for persistent chat history.
- Real-time streaming AI responses.
- Markdown and syntax-highlighted code rendering.
- Multiple AI model selection.
- Complete file and image upload functionality.
- Conversation search and folders.
- Dark mode and customizable themes.
- Export and share conversations.
- Text-to-speech functionality.

##  Project Objective

The main objective of Klyro AI is to develop a modern and user-friendly AI chatbot interface using React while gaining practical experience in component-based development, React Hooks, state management, and responsive UI design.



⭐ **If you like this project, consider giving it a star on GitHub!**

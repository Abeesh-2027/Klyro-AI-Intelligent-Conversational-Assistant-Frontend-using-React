import { useEffect, useRef, useState } from "react";
import {
  FiPlus,
  FiMic,
  FiSend,
  FiSquare,
  FiPaperclip,
  FiX,
  FiMessageSquare,
  FiArrowDown,
} from "react-icons/fi";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Login from "./Login";
import "./App.css";

const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

async function getAIResponse(message) {
  await new Promise((resolve) => setTimeout(resolve, 700));

  return `Thanks for your message! You said: "${message}"\n\nI'm currently running in demo mode. Connect your LLM API to enable real AI responses.`;
}

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const [attachment, setAttachment] = useState(null);

  const recognitionRef = useRef(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const requestIdRef = useRef(0);

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  const messages = activeChat?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  if (!loggedInUser) {
    return <Login onLogin={setLoggedInUser} />;
  }

  const updateChat = (chatId, updater) => {
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === chatId ? updater(chat) : chat
      )
    );
  };

  const createChat = () => {
    requestIdRef.current += 1;
    setLoading(false);

    const chat = {
      id: createId(),
      title: "New chat",
      pinned: false,
      messages: [],
      createdAt: Date.now(),
    };

    setChats((previous) => [chat, ...previous]);
    setActiveChatId(chat.id);
    setMessage("");
    setAttachment(null);
  };

  const selectChat = (chat) => {
    requestIdRef.current += 1;
    setLoading(false);
    setActiveChatId(chat.id);
    setMessage("");
    setAttachment(null);
  };

  const sendMessage = async (event) => {
    event?.preventDefault();

    const text = message.trim();
    if ((!text && !attachment) || loading) return;

    let chatId = activeChatId;
    let chat = chats.find((item) => item.id === chatId);

    if (!chat) {
      chat = {
        id: createId(),
        title: text ? text.slice(0, 36) : attachment.name,
        pinned: false,
        messages: [],
        createdAt: Date.now(),
      };
      chatId = chat.id;
      setChats((previous) => [chat, ...previous]);
      setActiveChatId(chatId);
    }

    const userMessage = {
      id: createId(),
      role: "user",
      content: text,
      fileName: attachment?.name || null,
    };

    const nextMessages = [...chat.messages, userMessage];

    updateChat(chatId, (current) => ({
      ...current,
      title:
        current.messages.length === 0
          ? (text || attachment?.name || "New chat").slice(0, 36)
          : current.title,
      messages: nextMessages,
    }));

    setMessage("");
    setAttachment(null);
    setLoading(true);

    const currentRequest = ++requestIdRef.current;

    try {
      const reply = await getAIResponse(text || "Please help with my attachment.");

      if (requestIdRef.current !== currentRequest) return;

      updateChat(chatId, (current) => ({
        ...current,
        messages: [
          ...current.messages,
          { id: createId(), role: "assistant", content: reply },
        ],
      }));
    } catch {
      if (requestIdRef.current !== currentRequest) return;

      updateChat(chatId, (current) => ({
        ...current,
        messages: [
          ...current.messages,
          {
            id: createId(),
            role: "assistant",
            content: "Sorry, something went wrong. Please try again.",
          },
        ],
      }));
    } finally {
      if (requestIdRef.current === currentRequest) {
        setLoading(false);
      }
    }
  };

  const toggleVoice = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Speech recognition isn't supported in this browser. Try Chrome or Edge."
      );
      return;
    }

    setVoiceError("");

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }

      setMessage(transcript.trim());
    };

    recognition.onerror = (event) => {
      setVoiceError(
        event.error === "not-allowed"
          ? "Microphone permission was denied. Allow microphone access in your browser."
          : `Voice input stopped: ${event.error}.`
      );
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setVoiceError("Unable to start voice input. Please try again.");
      setListening(false);
    }
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (file) setAttachment(file);
    event.target.value = "";
  };

  const handleLogout = () => {
    recognitionRef.current?.stop();
    setListening(false);
    setLoggedInUser("");
    setChats([]);
    setActiveChatId(null);
  };

  return (
    <div className="app-layout">
      <Sidebar
        userName={loggedInUser}
        onLogout={handleLogout}
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={createChat}
        onSelectChat={selectChat}
        onTogglePin={(id) =>
          updateChat(id, (chat) => ({ ...chat, pinned: !chat.pinned }))
        }
        onRenameChat={(id, title) =>
          updateChat(id, (chat) => ({ ...chat, title }))
        }
        onDeleteChat={(id) => {
          setChats((previous) => previous.filter((chat) => chat.id !== id));
          if (activeChatId === id) setActiveChatId(null);
        }}
      />

      <main className="main-content">
        <Navbar modelName="GPT OSS 120B" />

        <section className={`chat-workspace ${messages.length ? "has-messages" : ""}`}>
          {messages.length === 0 ? (
            <div className="welcome">
              

              <h1>What can I help with?</h1>
              <p>Klyro AI — your intelligent assistant</p>

              <Composer
                message={message}
                setMessage={setMessage}
                sendMessage={sendMessage}
                toggleVoice={toggleVoice}
                listening={listening}
                loading={loading}
                attachment={attachment}
                setAttachment={setAttachment}
                fileInputRef={fileInputRef}
                handleFile={handleFile}
              />

              {voiceError && <p className="voice-error">{voiceError}</p>}
            </div>
          ) : (
            <div className="conversation">
              <div className="message-list">
                {messages.map((item) => (
                  <article
                    className={`message-row ${item.role}`}
                    key={item.id}
                  >
                    <div className="message-bubble">
                      {item.fileName && (
                        <div className="message-file">
                          <FiPaperclip size={15} />
                          {item.fileName}
                        </div>
                      )}
                      {item.content && (
                        <div className="message-text">{item.content}</div>
                      )}
                    </div>
                  </article>
                ))}

                {loading && (
                  <div className="message-row assistant">
                    <div className="typing-bubble" aria-label="Klyro AI is thinking">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              <div className="composer-dock">
                <Composer
                  message={message}
                  setMessage={setMessage}
                  sendMessage={sendMessage}
                  toggleVoice={toggleVoice}
                  listening={listening}
                  loading={loading}
                  attachment={attachment}
                  setAttachment={setAttachment}
                  fileInputRef={fileInputRef}
                  handleFile={handleFile}
                />
                {voiceError && <p className="voice-error">{voiceError}</p>}
                <p className="composer-note">
                  Klyro AI can make mistakes. Check important information.
                </p>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Composer({
  message,
  setMessage,
  sendMessage,
  toggleVoice,
  listening,
  loading,
  attachment,
  setAttachment,
  fileInputRef,
  handleFile,
}) {
  return (
    <form className="chat-composer" onSubmit={sendMessage}>
      {attachment && (
        <div className="attachment-chip">
          <FiPaperclip size={15} />
          <span>{attachment.name}</span>
          <button
            type="button"
            onClick={() => setAttachment(null)}
            aria-label="Remove attachment"
          >
            <FiX size={15} />
          </button>
        </div>
      )}


<input
  type="text"
  className="composer-input"
  value={message}
  onChange={(event) => setMessage(event.target.value)}
  onKeyDown={(event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage(event);
    }
  }}
  placeholder="Message Klyro AI..."
  aria-label="Message Klyro AI"
/>


      <input
        ref={fileInputRef}
        type="file"
        className="hidden-file-input"
        onChange={handleFile}
      />

      <div className="composer-actions">
        <button
          type="button"
          className="composer-icon attach-button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach a file"
          title="Attach a file"
        >
          <FiPlus size={21} />
        </button>

        <div className="composer-right-actions">
          {listening ? (
            <button
              type="button"
              className="composer-icon voice-stop"
              onClick={toggleVoice}
              aria-label="Stop voice input"
              title="Stop listening"
            >
              <FiSquare size={17} />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="button"
              className="composer-icon voice-button"
              onClick={toggleVoice}
              aria-label="Start voice input"
              title="Voice input"
            >
              <FiMic size={19} />
            </button>
          )}

          <button
            type="submit"
            className="composer-icon send-button"
            disabled={loading || (!message.trim() && !attachment)}
            aria-label="Send message"
            title="Send message"
          >
            <FiSend size={18} />
          </button>
        </div>
      </div>
    </form>
  );
}

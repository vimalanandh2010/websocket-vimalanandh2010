import React, { useEffect, useState, useRef } from 'react';
import { socket } from './Login';

function Chat({ username, room }) {
    const [currentMessage, setCurrentMessage] = useState("");
    const [messageList, setMessageList] = useState([]);
    const messagesEndRef = useRef(null);

    const sendMessage = async () => {
        if (currentMessage !== "") {
            const messageData = {
                room: room,
                author: username,
                message: currentMessage,
                time: new Date(Date.now()).getHours() + ":" + new Date(Date.now()).getMinutes(),
            };

            await socket.emit("send_message", messageData);
            setMessageList((list) => [...list, messageData]);
            setCurrentMessage("");
        }
    };

    useEffect(() => {
        // Clean up previous listeners to avoid duplicates if re-rendered
        socket.off("receive_message");

        socket.on("receive_message", (data) => {
            setMessageList((list) => [...list, data]);
        });

        return () => {
            socket.off("receive_message");
        }
    }, [socket]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messageList]);

    return (
        <div className="chat-window">
            <div className="chat-header">
                <p>Live Chat - Room {room}</p>
                <div className="status-dot"></div>
            </div>
            <div className="chat-body">
                {messageList.map((messageContent, index) => {
                    const isMe = username === messageContent.author;
                    return (
                        <div
                            className="message"
                            id={isMe ? "you" : "other"}
                            key={index}
                        >
                            <div className="message-content">
                                <p>{messageContent.message}</p>
                            </div>
                            <div className="message-meta">
                                <p id="time">{messageContent.time}</p>
                                <p id="author">{messageContent.author}</p>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>
            <div className="chat-footer">
                <input
                    type="text"
                    value={currentMessage}
                    placeholder="Hey..."
                    onChange={(event) => setCurrentMessage(event.target.value)}
                    onKeyDown={(event) => {
                        event.key === "Enter" && sendMessage();
                    }}
                />
                <button onClick={sendMessage}>&#9658;</button>
            </div>

            <style>{`
        .chat-window {
          width: 90vw;
          max-width: 600px;
          height: 80vh;
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }
        .chat-header {
          height: 60px;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          padding: 0 20px;
          border-bottom: 1px solid var(--glass-border);
          justify-content: space-between;
        }
        .chat-header p {
          font-weight: 600;
          font-size: 1.1rem;
          margin: 0;
        }
        .status-dot {
          width: 10px;
          height: 10px;
          background: #22c55e;
          border-radius: 50%;
          box-shadow: 0 0 10px #22c55e;
        }
        .chat-body {
          flex: 1; 
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .chat-body::-webkit-scrollbar {
            width: 5px;
        }
        .chat-body::-webkit-scrollbar-thumb {
            background-color: var(--glass-border);
            border-radius: 5px;
        }
        .message {
          display: flex;
          flex-direction: column;
          max-width: 70%;
        }
        #you {
          align-self: flex-end;
          align-items: flex-end;
        }
        #other {
          align-self: flex-start;
          align-items: flex-start;
        }
        .message-content {
          padding: 12px 18px;
          border-radius: 18px;
          font-size: 0.95rem;
          line-height: 1.4;
          word-wrap: break-word;
          width: fit-content;
        }
        #you .message-content {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          color: white;
          border-bottom-right-radius: 4px;
        }
        #other .message-content {
          background: var(--bg-secondary);
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
          border-bottom-left-radius: 4px;
        }
        .message-meta {
          display: flex;
          gap: 8px;
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 4px;
        }
        #you .message-meta {
          flex-direction: row-reverse;
        }
        .chat-footer {
          height: 70px;
          display: flex;
          align-items: center;
          padding: 0 20px;
          background: rgba(255, 255, 255, 0.05);
          border-top: 1px solid var(--glass-border);
          gap: 12px;
        }
        .chat-footer input {
          flex: 1;
          background: rgba(0, 0, 0, 0.2);
          border: none;
          padding: 14px 20px;
          border-radius: 30px;
        }
        .chat-footer button {
          padding: 14px;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 1.2rem;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
        }
      `}</style>
        </div>
    );
}

export default Chat;

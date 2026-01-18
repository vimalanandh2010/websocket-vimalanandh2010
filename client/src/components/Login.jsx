import React, { useState } from 'react';
import io from 'socket.io-client';

const socket = io.connect("http://localhost:3001");

function Login({ setUsername, setRoom, setIsLoggedIn }) {
    const [name, setName] = useState("");
    const [room, setRoomInput] = useState("");

    const joinRoom = () => {
        if (name !== "" && room !== "") {
            socket.emit("join_room", room);
            setUsername(name);
            setRoom(room);
            setIsLoggedIn(true);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Welcome Back</h1>
                <p>Enter your details to join the chat</p>
                <input
                    type="text"
                    placeholder="Username..."
                    onChange={(event) => setName(event.target.value)}
                />
                <input
                    type="text"
                    placeholder="Room ID..."
                    onChange={(event) => setRoomInput(event.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && joinRoom()}
                />
                <button onClick={joinRoom}>Join Chat</button>
            </div>

            <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          width: 100vw;
        }
        .login-card {
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--glass-border);
          padding: 3rem;
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        .login-card h1 {
          margin: 0;
          font-size: 2rem;
          background: linear-gradient(to right, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .login-card p {
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }
        button {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          color: white;
          font-size: 1rem;
          margin-top: 1rem;
        }
      `}</style>
        </div>
    );
}

export { socket };
export default Login;

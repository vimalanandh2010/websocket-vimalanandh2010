import { useState } from 'react';
import './index.css';
import Login from './components/Login';
import Chat from './components/Chat';

function App() {
    const [username, setUsername] = useState("");
    const [room, setRoom] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div className="App">
            {!isLoggedIn ? (
                <Login
                    setUsername={setUsername}
                    setRoom={setRoom}
                    setIsLoggedIn={setIsLoggedIn}
                />
            ) : (
                <Chat username={username} room={room} />
            )}
        </div>
    );
}

export default App;

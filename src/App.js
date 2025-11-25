import React, { useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store from './store';
import { loginAsync, logout } from './Auth';

function LoginForm() {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.auth);

    const [username, setUsername] = useState('student');
    const [password, setPassword] = useState('password');

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginAsync({ username, password }));
    };

    return (
        <form onSubmit={handleSubmit} style={styles.card}>
            <h2>Login (Redux + JWT Demo)</h2>
            <div style={styles.field}>
                <label>Username</label>
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={styles.input}
                />
            </div>
            <div style={styles.field}>
                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />
            </div>
            <button type="submit" disabled={loading} style={styles.button}>
                {loading ? 'Logging in...' : 'Login'}
            </button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <p style={{ fontSize: 12, marginTop: 8 }}>
                Demo credentials: <b>student / password</b>
            </p>
        </form>
    );
}

function ProtectedArea() {
    const dispatch = useDispatch();
    const auth = useSelector((state) => state.auth);
    const handleFakeApiCall = () => {
        if (!auth.token) {
            alert('No token – user is not authenticated!');
            return;
        }
        alert(
            `Calling protected API with token: ${auth.token}\n\n`
        );
    };

    return (
        <div style={styles.card}>
            <h2>Protected Area</h2>
            <p>Welcome, <b>{auth.user?.username}</b> 👋</p>
            <p>
                <b>JWT Token in Redux state:</b>
            </p>
            <code style={styles.code}>{auth.token}</code>

            <button style={styles.button} onClick={handleFakeApiCall}>
                Call protected API
            </button>

            <button
                style={{ ...styles.button, backgroundColor: '#bbb', marginTop: 8 }}
                onClick={() => dispatch(logout())}
            >
                Logout
            </button>
        </div>
    );
}

function Root() {
    const { isAuthenticated } = useSelector((state) => state.auth);

    return (
        <div style={styles.page}>
            <h1>React Redux + JWT Demo</h1>
            {!isAuthenticated ? <LoginForm /> : <ProtectedArea />}
        </div>
    );
}

const styles = {
    page: {
        fontFamily: 'sans-serif',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    card: {
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 20,
        marginTop: 20,
        minWidth: 300,
    },
    field: {
        marginBottom: 10,
        display: 'flex',
        flexDirection: 'column',
    },
    input: {
        padding: 6,
        fontSize: 14,
    },
    button: {
        marginTop: 10,
        padding: '8px 12px',
        borderRadius: 4,
        border: 'none',
        cursor: 'pointer',
        backgroundColor: '#4caf50',
        color: 'white',
    },
    code: {
        display: 'block',
        padding: 8,
        background: '#f5f5f5',
        fontSize: 12,
        wordBreak: 'break-all',
        marginBottom: 10,
    },
};

function App() {
    return (
        <Provider store={store}>
            <Root />
        </Provider>
    );
}

export default App;
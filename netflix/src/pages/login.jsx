import React from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from './store';
import './login.css';



const Login = () => {
    const[username , setUsername] = React.useState("");
    const[password , setPassword] = React.useState("");
    const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === 'nisaanth@gmail.com' && password === '2007') {
      login(username);
      navigate('/home');
    } else {
      alert('Invalid username or password');
      navigate('/');
    }
  };

  const backgroundStyle = {
    backgroundImage: `url('https://wallpapers.com/images/hd/netflix-background-gs7hjuwvv2g0e9fj.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div style={backgroundStyle}>
      <div style={{ background: "rgba(49, 47, 47, 0.8)", padding: "20px", borderRadius: "10px" }}>
       <div className="login">
      <h2 className='Login'>Login</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} className='login-button'>Login</button>
    </div>
      </div>
    </div>
  );
}

export default Login;

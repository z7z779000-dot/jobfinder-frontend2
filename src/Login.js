import React, { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('ali777@gmail.com');
  const [password, setPassword] = useState('9876');
  const [message, setMessage] = useState('');

  const handleLogin = async () => {
    setMessage('⏳ جاري...');
    
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    console.log(data);
    
    if (data.token) {
      localStorage.setItem('token', data.token);
      setMessage('✅ تم! جاري التحويل...');
      window.location.href = '/dashboard';
    } else {
      setMessage('❌ ' + data.message);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <h2>تسجيل الدخول (اختبار)</h2>
      <button onClick={handleLogin}>دخول</button>
      <p>{message}</p>
    </div>
  );
}

export default Login;
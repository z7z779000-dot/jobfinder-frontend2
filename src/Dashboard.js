import React from 'react';

function Dashboard() {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ color: 'green' }}>✅ لوحة التحكم</h1>
      <p>مرحباً! أنت مسجل الدخول بنجاح</p>
      <button onClick={handleLogout} style={{ padding: '10px 20px', backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '5px' }}>
        تسجيل خروج
      </button>
    </div>
  );
}

export default Dashboard;
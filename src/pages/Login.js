// import React, { useState } from 'react';
// import axios from 'axios';

// function Login() {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [message, setMessage] = useState('');

//     const handleLogin = async (e) => {
//         e.preventDefault();
//         console.log("✅ 1. تم الضغط على زر الدخول");
        
//         try {
//             console.log("✅ 2. جاري إرسال الطلب إلى:", 'http://localhost:5000/api/auth/login');
//             const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
//             console.log("✅ 3. الرد من السيرفر:", res.data);
            
//             if (res.data.token) {
//                 localStorage.setItem('token', res.data.token);
//                 console.log("✅ 4. تم حفظ التوكن، جاري التحويل...");
//                 window.location.href = '/dashboard';
//             } else {
//                 setMessage('❌ لا يوجد token في الرد');
//             }
//         } catch (err) {
//             console.error("❌ خطأ:", err);
//             setMessage('❌ فشل تسجيل الدخول: ' + (err.response?.data?.message || err.message));
//         }
//     };

//     return (
//         <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
//             <h2>تسجيل الدخول</h2>
//             <form onSubmit={handleLogin}>
//                 <input 
//                     type="email" 
//                     placeholder="البريد الإلكتروني" 
//                     value={email} 
//                     onChange={(e) => setEmail(e.target.value)} 
//                     required 
//                     style={{ width: '100%', padding: '8px', margin: '10px 0' }} 
//                 />
//                 <input 
//                     type="password" 
//                     placeholder="كلمة المرور" 
//                     value={password} 
//                     onChange={(e) => setPassword(e.target.value)} 
//                     required 
//                     style={{ width: '100%', padding: '8px', margin: '10px 0' }} 
//                 />
//                 <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
//                     دخول
//                 </button>
//             </form>
//             <p style={{ color: 'red' }}>{message}</p>
//         </div>
//     );
// }

// export default Login;


import React, { useState } from 'react';
import axios from 'axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('⏳ جاري تسجيل الدخول...');
        
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            console.log("الرد:", res.data);
            
            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                setMessage('✅ تم تسجيل الدخول بنجاح! جاري التحويل...');
                // ✅ التحويل إلى الصفحة الرئيسية (App.js سيعرض Dashboard تلقائياً)
                window.location.href = '/';
            } else {
                setMessage('❌ لا يوجد token في الرد');
            }
        } catch (err) {
            console.error("خطأ:", err);
            setMessage('❌ فشل تسجيل الدخول: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h2>تسجيل الدخول</h2>
            <form onSubmit={handleLogin}>
                <input 
                    type="email" 
                    placeholder="البريد الإلكتروني" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }} 
                />
                <input 
                    type="password" 
                    placeholder="كلمة المرور" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }} 
                />
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    دخول
                </button>
            </form>
            <p style={{ marginTop: '20px', color: message.includes('✅') ? 'green' : 'red' }}>{message}</p>
        </div>
    );
}

export default Login;
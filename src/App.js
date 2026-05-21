// import React from 'react';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';

// function App() {
//   const token = localStorage.getItem('token');
//   const path = window.location.pathname;

//   // إذا كان المستخدم مسجل ويحاول الذهاب إلى لوحة التحكم
//   if (token && path === '/dashboard') {
//     return <Dashboard />;
//   }
  
//   // إذا كان المستخدم مسجل ويحاول الذهاب إلى الصفحة الرئيسية
//   if (token && path === '/') {
//     window.location.href = '/dashboard';
//     return null;
//   }

//   // إذا كان المستخدم غير مسجل
//   return <Login />;
// }

// export default App;

// import React from 'react';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';

// function App() {
//   const token = localStorage.getItem('token');
//   console.log("Token in App:", token);  // تأكد من وجود التوكن

//   if (token) {
//     return <Dashboard />;
//   }
//   return <Login />;
// }

// export default App;
// import React, { useState, useEffect } from 'react';

// function App() {
//   const [isLogin, setIsLogin] = useState(false);
//   const [cvFile, setCvFile] = useState(null);
//   const [jobDesc, setJobDesc] = useState('');
//   const [analysis, setAnalysis] = useState(null);
//   const [matchResult, setMatchResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const token = localStorage.getItem('token');

//   const handleUpload = async () => {
//     setLoading(true);
//     const formData = new FormData();
//     formData.append('cvFile', cvFile);
//     const res = await fetch('http://localhost:5000/api/application/upload-cv', {
//       method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: formData
//     });
//     const data = await res.json();
//     if (data.success) { setAnalysis(data.data); alert("تم التحليل بنجاح!"); }
//     setLoading(false);
//   };

//   const handleCompare = async () => {
//     setLoading(true);
//     const res = await fetch('http://localhost:5000/api/application/compare', {
//       method: 'POST',
//       headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
//       body: JSON.stringify({ jobDescription: jobDesc })
//     });
//     const data = await res.json();
//     setMatchResult(data);
//     setLoading(false);
//   };

//   if (!isLogin) return <div style={{textAlign:'center', marginTop:'100px'}}><button onClick={() => setIsLogin(true)}>دخول النظام الاحترافي</button></div>;

//   return (
//     <div style={{ display: 'flex', direction: 'rtl', fontFamily: 'Arial', backgroundColor: '#f4f7f9', minHeight: '100vh' }}>
//       {/* Sidebar */}
//       <aside style={{ width: '250px', background: '#001529', color: '#fff', padding: '20px' }}>
//         <h2>AI Recruit Pro</h2>
//         <p>نظام ذكاء الشركات</p>
//       </aside>

//       {/* Main Content */}
//       <main style={{ flex: 1, padding: '30px' }}>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
//           {/* القسم الأول: رفع وتدقيق الـ CV */}
//           <div style={{ background: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
//             <h3>🛠️ فاحص الـ ATS</h3>
//             <input type="file" onChange={(e) => setCvFile(e.target.files[0])} />
//             <button onClick={handleUpload} style={{ background: '#1890ff', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
//               {loading ? 'جاري التحليل...' : 'تحليل الـ CV'}
//             </button>

//             {analysis && (
//               <div style={{ marginTop: '20px' }}>
//                 <div style={{ fontSize: '24px', fontWeight: 'bold', color: analysis.atsScore > 50 ? 'green' : 'red' }}>
//                   درجة الجودة: {analysis.atsScore}%
//                 </div>
//                 {analysis.criticalErrors.map((err, i) => (
//                   <p key={i} style={{ color: 'red', fontSize: '13px' }}>{err}</p>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* القسم الثاني: مطابقة الوظيفة (هذا ما ستبيعه للشركات) */}
//           <div style={{ background: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
//             <h3>🎯 مطابقة الوظيفة المستهدفة</h3>
//             <textarea 
//               placeholder="ضع وصف الوظيفة هنا (Job Description)..." 
//               style={{ width: '100%', height: '100px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
//               onChange={(e) => setJobDesc(e.target.value)}
//             ></textarea>
//             <button onClick={handleCompare} style={{ background: '#52c41a', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
//               تحليل نسبة القبول
//             </button>

//             {matchResult && (
//               <div style={{ marginTop: '20px', borderTop: '2px solid #eee', paddingTop: '10px' }}>
//                 <h4 style={{ color: '#52c41a' }}>نسبة التطابق: {matchResult.matchScore}%</h4>
//                 <p>⚠️ كلمات مفقودة يجب إضافتها:</p>
//                 <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
//                   {matchResult.missingKeywords.map((word, i) => (
//                     <span key={i} style={{ background: '#fff1f0', color: '#cf1322', padding: '2px 8px', borderRadius: '10px', fontSize: '12px' }}>{word}</span>
//                   ))}
//                 </div>
//                 <div style={{ marginTop: '15px', background: '#f9f9f9', padding: '10px', borderRadius: '5px' }}>
//                   <strong>💡 كيف ترفع نسبتك؟</strong>
//                   {matchResult.tailoredAdvice.map((adv, i) => <p key={i} style={{ fontSize: '12px', margin: '5px 0' }}>- {adv}</p>)}
//                 </div>
//               </div>
//             )}
//           </div>

//         </div>
//       </main>
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";

function App() {
    // إعدادات الـ CV والرفع
    const [cvText, setCvText] = useState("");
    const [uploading, setUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState("");

    // إعدادات وصف الوظيفة والمطابقة
    const [jobDescription, setJobDescription] = useState("");
    const [loading, setLoading] = useState(false);
    
    // إعدادات عرض البيانات المنسقة من الجيسون
    const [matchPercentage, setMatchPercentage] = useState(null);
    const [technicalAnalysis, setTechnicalAnalysis] = useState("");
    const [coverLetterArabic, setCoverLetterArabic] = useState("");
    const [coverLetterEnglish, setCoverLetterEnglish] = useState("");

    // 📁 1. دالة إرسال وحفظ نص الـ CV
    const handleCvSubmit = async () => {
        if (!cvText.trim()) {
            alert("الرجاء لصق نص السيرة الذاتية أولاً");
            return;
        }
        setUploading(true);
        setUploadStatus("");

        try {
            // التعديل هنا: تم تغيير localhost إلى رابط ريندر
            const response = await fetch("https://jobfinder-backend-rf88.onrender.com/api/application/upload", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: cvText })
            });
            const data = await response.json();
            if (data.success) {
                setUploadStatus("✅ تم تفعيل وحفظ السيرة الذاتية في النظام بنجاح وبشكل جذري!");
            } else {
                setUploadStatus(`❌ فشل الحفظ: ${data.message}`);
            }
        } catch (error) {
            setUploadStatus(`❌ خطأ اتصال بالسيرفر: ${error.message}`);
        } finally {
            setUploading(false);
        }
    };

    // 🤖 2. دالة تشغيل المطابقة الكبرى
    const handleCompare = async () => {
        if (!jobDescription.trim()) {
            alert("الرجاء إدخال وصف الوظيفة المستهدفة أولاً");
            return;
        }
        setLoading(true);
        setMatchPercentage(null);
        setTechnicalAnalysis("");
        setCoverLetterArabic("");
        setCoverLetterEnglish("");

        try {
            // التعديل هنا أيضاً: تم تغيير localhost إلى رابط ريندر
            const response = await fetch("https://jobfinder-backend-rf88.onrender.com/api/application/compare", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ jobDescription })
            });
            const data = await response.json();

            if (data.success) {
                setMatchPercentage(data.matchPercentage);
                setTechnicalAnalysis(data.technicalAnalysis);
                setCoverLetterArabic(data.coverLetterArabic);
                setCoverLetterEnglish(data.coverLetterEnglish);
            } else {
                alert(data.message || "حدث خطأ غير متوقع في معالجة البيانات بالسيرفر.");
            }
        } catch (error) {
            alert(`فشل الاتصال بالسيرفر: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "40px 20px", maxWidth: "900px", margin: "0 auto", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: "#333", direction: "rtl", textAlign: "right" }}>
            
            <header style={{ textAlign: "center", marginBottom: "40px" }}>
                <h1 style={{ color: "#0056b3", fontSize: "28px", fontWeight: "bold" }}>🚀 نظام المطابقة والتحليل الذكي المطور</h1>
                <p style={{ color: "#666" }}>حل جذري ومتكامل لإدارة وتحليل التوافق الفني للسير الذاتية</p>
            </header>

            {/* 📝 قسم الـ CV */}
            <section style={{ backgroundColor: "#ffffff", padding: "25px", borderRadius: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "30px", borderTop: "4px solid #28a745" }}>
                <h3 style={{ color: "#28a745", marginTop: 0, marginBottom: "15px" }}>📝 الخطوة 1: تهيئة النظام بالسيرة الذاتية (CV)</h3>
                <textarea
                    value={cvText}
                    onChange={(e) => setCvText(e.target.value)}
                    placeholder="انسخ نص الـ CV الخاص بك بالكامل وألصقه هنا ليقوم النظام بحفظه واعتماده..."
                    rows={5}
                    style={{ width: "100%", padding: "12px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px", boxSizing: "border-box" }}
                />
                <button 
                    onClick={handleCvSubmit}
                    disabled={uploading}
                    style={{ marginTop: "12px", width: "100%", padding: "12px", backgroundColor: uploading ? "#ccc" : "#28a745", color: "#fff", border: "none", borderRadius: "6px", cursor: uploading ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "15px" }}
                >
                    {uploading ? "جاري تبيت وحفظ الـ CV..." : "💾 حفظ واعتماد الـ CV في النظام"}
                </button>
                {uploadStatus && (
                    <div style={{ marginTop: "12px", padding: "10px", borderRadius: "4px", backgroundColor: uploadStatus.includes("✅") ? "#e2f0d9" : "#fbe5d6", color: uploadStatus.includes("✅") ? "#385723" : "#c65911", fontWeight: "500" }}>
                        {uploadStatus}
                    </div>
                )}
            </section>

            {/* 🎯 قسم وصف الوظيفة */}
            <section style={{ backgroundColor: "#ffffff", padding: "25px", borderRadius: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "30px", borderTop: "4px solid #007bff" }}>
                <h3 style={{ color: "#007bff", marginTop: 0, marginBottom: "15px" }}>🔍 الخطوة 2: تحليل ومطابقة الوظيفة المستهدفة</h3>
                <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="أدخل وصف الوظيفة الشامل والكامل هنا لبدء مقارنته بالـ CV الحالية..."
                    rows={6}
                    style={{ width: "100%", padding: "12px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px", boxSizing: "border-box" }}
                />
                <button 
                    onClick={handleCompare} 
                    disabled={loading}
                    style={{ marginTop: "12px", width: "100%", padding: "14px", backgroundColor: loading ? "#ccc" : "#007bff", color: "#fff", border: "none", borderRadius: "6px", cursor: loading ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "16px" }}
                >
                    {loading ? "⏳ جاري تشغيل عقل الذكاء الاصطناعي ومطابقة البيانات حتماً..." : "🤖 ابدأ المطابقة الفورية واستخراج التقارير للإدارة"}
                </button>
            </section>

            {/* 📊 شاشة عرض النتائج المنظمة كلياً للمدير العام */}
            {matchPercentage !== null && (
                <section style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.15)", borderTop: "4px solid #6f42c1" }}>
                    <h3 style={{ color: "#6f42c1", marginTop: 0, marginBottom: "25px", textAlign: "center", borderBottom: "2px solid #eee", paddingBottom: "10px" }}>📊 التقارير الفنية الصادرة للمطابقة الذكية</h3>
                    
                    {/* شريط نسبة التوافق */}
                    <div style={{ display: "flex", alignItems: "center", marginBottom: "30px", backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "8px" }}>
                        <span style={{ fontWeight: "bold", marginLeft: "15px", minWidth: "160px" }}>🎯 نسبة التوافق العامة:</span>
                        <div style={{ flexGrow: 1, backgroundColor: "#e9ecef", borderRadius: "10px", overflow: "hidden", position: "relative", height: "26px" }}>
                            <div style={{ width: `${matchPercentage}%`, backgroundColor: matchPercentage > 70 ? "#28a745" : "#ffc107", height: "100%", transition: "width 0.8s ease-in-out" }}></div>
                            <span style={{ position: "absolute", top: "2px", left: "50%", transform: "translateX(-50%)", fontSize: "14px", fontWeight: "bold", color: "#000" }}>{matchPercentage}%</span>
                        </div>
                    </div>

                    {/* التحليل الفني للمهارات والثغرات */}
                    <div style={{ marginBottom: "25px", backgroundColor: "#f4f9f9", padding: "20px", borderRadius: "8px", borderRight: "5px solid #17a2b8" }}>
                        <h4 style={{ margin: "0 0 12px 0", color: "#17a2b8", fontSize: "16px", fontWeight: "bold" }}>🔍 التحليل الفني للمهارات والفجوات:</h4>
                        <p style={{ whiteSpace: "pre-line", lineHeight: "1.8", margin: 0, color: "#333", fontSize: "15px" }}>{technicalAnalysis}</p>
                    </div>

                    {/* خطاب التغطية المقترح - عربي */}
                    <div style={{ marginBottom: "25px", backgroundColor: "#f5fbf6", padding: "20px", borderRadius: "8px", borderRight: "5px solid #28a745" }}>
                        <h4 style={{ margin: "0 0 12px 0", color: "#28a745", fontSize: "16px", fontWeight: "bold" }}>📝 خطاب التغطية المقترح (باللغة العربية):</h4>
                        <p style={{ whiteSpace: "pre-line", lineHeight: "1.8", margin: 0, color: "#333", fontSize: "15px" }}>{coverLetterArabic}</p>
                    </div>

                    {/* خطاب التغطية المقترح - إنجليزي */}
                    <div style={{ marginBottom: "10px", backgroundColor: "#fffdf5", padding: "20px", borderRadius: "8px", borderLeft: "5px solid #ffc107", direction: "ltr", textAlign: "left" }}>
                        <h4 style={{ margin: "0 0 12px 0", color: "#b8860b", fontSize: "16px", fontWeight: "bold" }}>✉️ Generated Cover Letter (English):</h4>
                        <p style={{ whiteSpace: "pre-line", lineHeight: "1.8", margin: 0, color: "#333", fontSize: "15px" }}>{coverLetterEnglish}</p>
                    </div>
                </section>
            )}
        </div>
    );
}

export default App;
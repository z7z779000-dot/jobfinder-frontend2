import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/';
      return;
    }

    // جلب بيانات المستخدم
    axios.get('http://localhost:5000/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setUser(res.data.user))
    .catch(() => {
      localStorage.removeItem('token');
      window.location.href = '/';
    });

    // جلب السيرة الذاتية
    axios.get('http://localhost:5000/api/application/my-cv', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setCvData(res.data.data);
      fetchRecommendedJobs(res.data.data?.skills || []);
    })
    .catch(() => {
      setCvData(null);
      fetchRecommendedJobs([]);
    })
    .finally(() => setLoading(false));
  }, []);

  // دالة حساب نسبة التطابق بين مهارات المستخدم والوظيفة
  const calculateMatchPercentage = (jobSkills, userSkills) => {
    if (!userSkills.length || !jobSkills.length) return 0;
    const matchedSkills = userSkills.filter(skill => 
      jobSkills.some(js => js.toLowerCase() === skill.toLowerCase())
    );
    return Math.round((matchedSkills.length / jobSkills.length) * 100);
  };

  const fetchRecommendedJobs = async (userSkills) => {
    const token = localStorage.getItem('token');
    setLoadingJobs(true);
    try {
      const res = await axios.get('http://localhost:5000/api/jobs/recommended', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // حساب نسبة التطابق لكل وظيفة
      const jobsWithMatch = res.data.data.map(job => ({
        ...job,
        matchPercentage: calculateMatchPercentage(job.skills || [], userSkills),
        commonSkills: (job.skills || []).filter(skill => 
          userSkills.some(us => us.toLowerCase() === skill.toLowerCase())
        )
      }));
      
      // ترتيب حسب نسبة التطابق (الأعلى أولاً)
      const sortedJobs = jobsWithMatch.sort((a, b) => b.matchPercentage - a.matchPercentage);
      setRecommendedJobs(sortedJobs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingJobs(false);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('❌ الرجاء اختيار ملف أولاً');
      return;
    }

    const formData = new FormData();
    formData.append('cvFile', selectedFile);

    setUploading(true);
    setMessage('⏳ جاري الرفع والتحليل...');

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/application/upload-cv', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      setCvData(res.data.data);
      setMessage('✅ تم رفع وتحليل السيرة الذاتية بنجاح!');
      setSelectedFile(null);
      document.getElementById('cvFile').value = '';
      // تحديث الوظائف المقترحة بعد الرفع
      fetchRecommendedJobs(res.data.data?.skills || []);
    } catch (err) {
      setMessage('❌ فشل الرفع: ' + (err.response?.data?.message || err.message));
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>⏳ جاري التحميل...</h2>;

  return (
    <div style={{ maxWidth: '1000px', margin: '30px auto', padding: '20px', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
        <h1>👋 مرحباً {user?.name}</h1>
        <button onClick={handleLogout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>🚪 تسجيل خروج</button>
      </div>
      <p style={{ color: '#666' }}>📧 {user?.email}</p>

      {/* رفع السيرة الذاتية */}
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '10px' }}>
        <h3>📄 رفع السيرة الذاتية (PDF)</h3>
        <input type="file" id="cvFile" accept="application/pdf" onChange={handleFileChange} style={{ margin: '10px 0', display: 'block' }} />
        <button onClick={handleUpload} disabled={uploading} style={{ padding: '8px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: uploading ? 'not-allowed' : 'pointer' }}>
          {uploading ? 'جاري الرفع...' : 'رفع وتحليل'}
        </button>
        {message && <p style={{ marginTop: '10px', color: message.includes('✅') ? 'green' : 'red' }}>{message}</p>}
      </div>

      {/* المهارات المستخرجة */}
      {cvData && (
        <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e9ecef', borderRadius: '10px' }}>
          <h3>🧠 المهارات المستخرجة من السيرة الذاتية</h3>
          {cvData.skills && cvData.skills.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
              {cvData.skills.map((skill, idx) => (
                <span key={idx} style={{ backgroundColor: '#007bff', color: 'white', padding: '5px 12px', borderRadius: '20px', fontSize: '14px' }}>{skill}</span>
              ))}
            </div>
          ) : (
            <p>لم يتم العثور على مهارات واضحة. حاول رفع ملف PDF يحتوي على مهاراتك.</p>
          )}
        </div>
      )}

      {/* الوظائف المقترحة بالذكاء الاصطناعي */}
      <div style={{ marginTop: '40px' }}>
        <h2>🚀 وظائف مقترحة لك (AI)</h2>
        {loadingJobs ? (
          <p>⏳ جاري البحث عن وظائف مناسبة...</p>
        ) : recommendedJobs.length === 0 ? (
          <p>⚠️ لا توجد وظائف متاحة حالياً أو قم برفع سيرة ذاتية أولاً.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
            {recommendedJobs.map(job => (
              <div key={job._id} style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '10px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0 }}>{job.title}</h3>
                  <span style={{ 
                    backgroundColor: job.matchPercentage > 70 ? '#28a745' : (job.matchPercentage > 40 ? '#ffc107' : '#dc3545'), 
                    color: 'white', 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    fontSize: '12px' 
                  }}>
                    {job.matchPercentage}% تطابق
                  </span>
                </div>
                <p style={{ margin: '5px 0', color: '#555' }}>🏢 {job.company} | 📍 {job.location} | 💼 {job.jobType}</p>
                <p style={{ marginTop: '10px' }}>{job.description?.substring(0, 150)}...</p>
                {job.commonSkills && job.commonSkills.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {job.commonSkills.map((skill, idx) => (
                      <span key={idx} style={{ backgroundColor: '#28a745', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '12px' }}>✓ {skill}</span>
                    ))}
                  </div>
                )}
                <button style={{ marginTop: '12px', padding: '6px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>تقدم الآن</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
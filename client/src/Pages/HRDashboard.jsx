import { useState, useEffect } from "react";
import { 
  TrendingUp, Briefcase, CheckCircle, XCircle, Users, Calendar, 
  Plus, Clock, CloudUpload, FileText, AlertCircle 
} from "lucide-react";

import { request } from "../api/axios";

const CreateJob = () => {
  const [jobs, setJobs] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalJobs: 0,
    activeJobs: 0,
    expiredJobs: 0,
    totalApplications: 0,
    todayJobs: 0,
  });

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [positions, setPositions] = useState(1);

  // Bulk Upload States
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStats, setUploadStats] = useState({ success: 0, failed: 0 });

  const fetchJobs = async () => {
    try {
      const res = await request("/api/hr/jobs", {}, "GET");
      setJobs(res.data || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await request("/api/hr/analytics", {}, "GET");
      setAnalytics(res.data || analytics);
    } catch (err) {
      console.error("Error fetching analytics:", err);
    }
  };

  const createJob = async () => {
    if (!title.trim() || !desc.trim()) return alert("Please fill all fields");

    try {
      await request("/api/hr/jobs", { title, description: desc, positions }, "POST");
      setTitle(""); setDesc(""); setPositions(1);
      fetchJobs();
      fetchAnalytics();
      alert("Job created successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create job");
    }
  };

  const expireJob = async (jobId) => {
    try {
      await request(`/api/hr/jobs/${jobId}/expire`, {}, "POST");
      fetchJobs();
      fetchAnalytics();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to expire job");
    }
  };

  // Bulk Upload Logic
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files).filter(file => 
      file.type === "application/pdf" && file.size <= 10 * 1024 * 1024
    );
    setSelectedFiles(files);
    setUploadStats({ success: 0, failed: 0 });
    setUploadProgress(0);
  };

  const uploadResumesInChunks = async () => {
    if (selectedFiles.length === 0) return alert("No resumes selected");

    setUploading(true);
    const chunkSize = 10;
    let success = 0;
    let failed = 0;

    for (let i = 0; i < selectedFiles.length; i += chunkSize) {
      const chunk = selectedFiles.slice(i, i + chunkSize);
      const formData = new FormData();
      chunk.forEach(file => formData.append("resumes", file));

      try {
        await request("/api/hr/upload-resumes", formData, "POST");
        success += chunk.length;
      } catch (err) {
        failed += chunk.length;
        console.error("Upload chunk failed:", err);
      }

      const progress = Math.round(((i + chunk.length) / selectedFiles.length) * 100);
      setUploadProgress(progress);
      setUploadStats({ success, failed });

      await new Promise(r => setTimeout(r, 400));
    }

    setUploading(false);
    alert(`Upload Complete! Success: ${success}  Failed: ${failed}`);
  };

  useEffect(() => {
    fetchJobs();
    fetchAnalytics();
  }, []);

  const StatCard = ({ icon: Icon, value, label, color, bgColor }) => {
    const [isHovered, setIsHovered] = useState(false);
    return (
      <div onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
        style={{
          background: `linear-gradient(135deg, ${bgColor}20 0%, ${bgColor}08 100%)`,
          border: `2px solid ${bgColor}40`,
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
          boxShadow: isHovered ? `0 12px 24px ${bgColor}30` : '0 4px 12px rgba(0,0,0,0.08)',
          transition: 'all 0.3s ease',
          cursor: 'pointer'
        }}>
        <div style={{ backgroundColor: color, width: '56px', height: '56px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 12px ${color}40` }}>
          <Icon style={{ width: '28px', height: '28px', color: 'white' }} />
        </div>
        <div>
          <div style={{ fontSize: '32px', fontWeight: '800', color, marginBottom: '4px' }}>{value}</div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280' }}>{label}</div>
        </div>
      </div>
    );
  };

  const calculateProgress = (filled, total) => total > 0 ? (filled / total) * 100 : 0;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '48px', fontWeight: '900', color: 'white', textShadow: '0 4px 12px rgba(0,0,0,0.2)', marginBottom: '12px', letterSpacing: '-1px' }}>
            HR Dashboard
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>
            Manage your recruitment pipeline efficiently
          </p>
        </div>

        {/* Analytics */}
        <div style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)', borderRadius: '24px', padding: '40px', marginBottom: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px', padding: '10px' }}>
              <TrendingUp style={{ width: '24px', height: '24px', color: 'white' }} />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#1f2937', margin: 0 }}>Analytics Overview</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            <StatCard icon={Briefcase} value={analytics.totalJobs} label="Total Jobs" color="#667eea" bgColor="#667eea" />
            <StatCard icon={CheckCircle} value={analytics.activeJobs} label="Active Jobs" color="#10b981" bgColor="#10b981" />
            <StatCard icon={Calendar} value={analytics.todayJobs || 0} label="Today's Jobs" color="#f59e0b" bgColor="#f59e0b" />
            <StatCard icon={XCircle} value={analytics.expiredJobs} label="Expired Jobs" color="#ef4444" bgColor="#ef4444" />
            <StatCard icon={Users} value={analytics.totalApplications} label="Applications" color="#8b5cf6" bgColor="#8b5cf6" />
          </div>
        </div>

        {/* Bulk Resume Upload */}
        <div style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)', borderRadius: '24px', padding: '40px', marginBottom: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px', padding: '10px' }}>
              <CloudUpload style={{ width: '24px', height: '24px', color: 'white' }} />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#1f2937', margin: 0 }}>Bulk Resume Upload</h2>
          </div>

          <div 
            style={{ border: '3px dashed #667eea', borderRadius: '20px', padding: '60px 20px', textAlign: 'center', background: '#f8faff', cursor: 'pointer', transition: 'all 0.3s ease' }}
            onClick={() => document.getElementById('bulk-resume-input').click()}
          >
            <FileText style={{ width: 80, height: 80, color: '#667eea', margin: '0 auto 16px' }} />
            <p style={{ fontSize: '18px', fontWeight: '600', color: '#4b5563' }}>Drop resumes here or click to browse</p>
            <p style={{ color: '#9ca3af', marginTop: 8 }}>PDF only • Max 10MB each • Multiple files allowed</p>
            <input id="bulk-resume-input" type="file" multiple accept=".pdf" hidden onChange={handleFileSelect} />
          </div>

          {selectedFiles.length > 0 && (
            <div style={{ marginTop: 24, padding: 20, background: '#f3f4f6', borderRadius: 16 }}>
              <p style={{ fontWeight: 'bold', marginBottom: 12 }}>{selectedFiles.length} resume(s) selected</p>
              
              {uploading && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div style={{ width: '100%', height: 12, background: '#e5e7eb', borderRadius: 6, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${uploadProgress}%`, background: 'linear-gradient(90deg, #667eea, #764ba2)', transition: 'width 0.4s ease' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 20, marginTop: 12, fontSize: '14px' }}>
                    <span style={{ color: '#10b981' }}>Success: {uploadStats.success}</span>
                    <span style={{ color: '#ef4444' }}>Failed: {uploadStats.failed}</span>
                  </div>
                </div>
              )}

              <button
                onClick={uploadResumesInChunks}
                disabled={uploading}
                style={{
                  background: uploading ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '14px 32px',
                  border: 'none',
                  borderRadius: 12,
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: uploading ? 'not-allowed' : 'pointer',
                  marginTop: 16
                }}
              >
                {uploading ? "Uploading..." : `Upload ${selectedFiles.length} Resumes`}
              </button>
            </div>
          )}
        </div>

        <div style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)', borderRadius: '24px', padding: '40px', marginBottom: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px', padding: '10px' }}>
              <Plus style={{ width: '24px', height: '24px', color: 'white' }} />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#1f2937', margin: 0 }}>Create New Job</h2>
          </div>
          
   
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 3fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Job Title</label>
              <input 
                type="text" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder="e.g. Senior Developer" 
                style={{ 
                  width: '100%', 
                  padding: '14px 16px', 
                  border: '2px solid #e5e7eb', 
                  borderRadius: '12px',
                  fontSize: '16px',
                  transition: 'border-color 0.2s',
                  outline: 'none',
                  boxSizing: 'border-box'
                }} 
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Description</label>
              <input 
                type="text" 
                value={desc} 
                onChange={e => setDesc(e.target.value)} 
                placeholder="Job description" 
                style={{ 
                  width: '100%', 
                  padding: '14px 16px', 
                  border: '2px solid #e5e7eb', 
                  borderRadius: '12px',
                  fontSize: '16px',
                  transition: 'border-color 0.2s',
                  outline: 'none',
                  boxSizing: 'border-box'
                }} 
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>Positions</label>
              <input 
                type="number" 
                value={positions} 
                onChange={e => setPositions(Number(e.target.value))} 
                min="1" 
                style={{ 
                  width: '100%', 
                  padding: '14px 16px', 
                  border: '2px solid #e5e7eb', 
                  borderRadius: '12px',
                  fontSize: '16px',
                  transition: 'border-color 0.2s',
                  outline: 'none',
                  boxSizing: 'border-box'
                }} 
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>
          
          <button 
            onClick={createJob} 
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              color: 'white', 
              padding: '16px 32px', 
              border: 'none', 
              borderRadius: '12px', 
              fontWeight: '700', 
              cursor: 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
            }}
          >
            <Plus style={{ width: '20px', height: '20px' }} /> Create Job
          </button>
        </div>

        {/* Job Listings */}
        <div style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)', borderRadius: '24px', padding: '40px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px', padding: '10px' }}>
                <Clock style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#1f2937', margin: 0 }}>Job Listings</h2>
              <span style={{ background: 'rgba(102, 126, 234, 0.15)', color: '#667eea', padding: '6px 16px', borderRadius: '20px', fontWeight: '700' }}>
                {jobs.length} Total
              </span>
            </div>
          </div>

          {jobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
              <Briefcase style={{ width: '80px', height: '80px', color: '#e5e7eb', margin: '0 auto' }} />
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#6b7280', margin: '16px 0 8px' }}>No jobs posted yet</h3>
              <p style={{ color: '#9ca3af' }}>Create your first job posting to get started</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '24px' }}>
              {jobs.map(job => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  progress={calculateProgress(job.filled_positions || 0, job.positions)} 
                  isExpired={job.isExpired} 
                  applicationCount={job.application_count || 0} 
                  onExpire={expireJob} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// JobCard Component
const JobCard = ({ job, progress, isExpired, applicationCount, onExpire }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isExpired ? 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)' : 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
        border: `2px solid ${isExpired ? '#fecaca' : '#bae6fd'}`,
        borderRadius: '20px',
        padding: '28px',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 16px 32px rgba(0,0,0,0.15)' : '0 8px 16px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Status Badge */}
      <div style={{ 
        position: 'absolute', 
        top: '20px', 
        right: '20px',
        background: isExpired ? '#ef4444' : '#10b981',
        color: 'white',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        {isExpired ? <XCircle size={14} /> : <CheckCircle size={14} />}
        {isExpired ? 'Expired' : 'Active'}
      </div>

      {/* Job Title */}
      <h3 style={{ 
        fontSize: '24px', 
        fontWeight: '800', 
        color: '#1f2937', 
        marginBottom: '12px',
        paddingRight: '100px'
      }}>
        {job.title}
      </h3>

      {/* Description */}
      <p style={{ 
        color: '#6b7280', 
        fontSize: '15px', 
        marginBottom: '20px',
        lineHeight: '1.6'
      }}>
        {job.description}
      </p>

      {/* Stats Row */}
      <div style={{ 
        display: 'flex', 
        gap: '16px', 
        marginBottom: '20px',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Users style={{ width: '18px', height: '18px', color: '#667eea' }} />
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
            {job.filled_positions || 0}/{job.positions} Filled
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText style={{ width: '18px', height: '18px', color: '#8b5cf6' }} />
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
            {applicationCount} Applications
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: '8px' 
        }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>
            Hiring Progress
          </span>
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#667eea' }}>
            {Math.round(progress)}%
          </span>
        </div>
        <div style={{ 
          width: '100%', 
          height: '10px', 
          background: '#e5e7eb', 
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{ 
            height: '100%', 
            width: `${progress}%`, 
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            transition: 'width 0.5s ease',
            borderRadius: '10px'
          }} />
        </div>
      </div>

      {/* Action Button */}
      {!isExpired && (
        <button
          onClick={() => onExpire(job.id)}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: 'white',
            padding: '12px',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.02)';
            e.target.style.boxShadow = '0 6px 16px rgba(239, 68, 68, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = 'none';
          }}
        >
          <XCircle size={16} />
          Mark as Expired
        </button>
      )}
    </div>
  );
};

export default CreateJob;
// src/components/ResumeUpload.js
import React, { useState } from 'react';

const ResumeUpload = () => {
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFileName(e.target.files[0].name);
    // 📌 You can add real upload API call here later
  };

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      alert("Resume uploaded successfully ✅");
    }, 1000);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-8">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Upload Your Resume</h2>
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        className="mb-4"
      />
      {fileName && <p className="text-gray-700 mb-2">Selected: {fileName}</p>}
      <button
        onClick={handleUpload}
        disabled={!fileName || uploading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
};

export default ResumeUpload;

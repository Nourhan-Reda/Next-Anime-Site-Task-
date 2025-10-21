
'use client';
import React, { useState } from 'react';
import './add.css';

const Page = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (title.trim() && description.trim()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
    setTitle("");
    setDescription("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="anime-page">
      <div className="bg-orb orb1"></div>
      <div className="bg-orb orb2"></div>
      <div className="bg-orb orb3"></div>

      <div className="container d-flex align-items-center justify-content-center min-vh-100">
        <div className="form-container p-5 position-relative" style={{ maxWidth: '500px', width: '100%' }}>
          <div className="floating-star star-top">⭐</div>
          <div className="floating-star star-bottom">💫</div>
          <div className="mb-4">
            <label htmlFor="imageTitle" className="form-label anime-label">
              ✨TITLE ✨
            </label>
            <div className="position-relative">
              <input
                type="text"
                className="form-control form-control-lg custom-input"
                id="imageTitle"
                placeholder="Enter your anime title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <span className="input-icon">🎌</span>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="Description" className="form-label anime-label">
              📝 DESCRIPTION 📝
            </label>
            <div className="position-relative">
              <textarea
                className="form-control custom-input"
                id="Description"
             
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
              ></textarea>
              <span className="input-icon-textarea">✍️</span>
            </div>
          </div>

          <button className="btn btn-primary w-100 py-3 anime-btn mb-3" onClick={handleSubmit}>
            SUBMIT  📝
          </button>

          {submitted && (
            <div className="alert success-alert text-white text-center">
              ✅ SUCCESS!submitted! ✅
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
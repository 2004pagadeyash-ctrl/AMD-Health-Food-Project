import React, { useState, useRef } from 'react';
import { Camera, Upload, RefreshCw, CheckCircle2 } from 'lucide-react';
import { classifyFood } from '../services/classifier';
import { analysisAPI } from '../services/api';

const Scanner = ({ onResult, onReset, selectedGoal }) => {
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const imageRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      setImagePreview(event.target.result);
      setLoading(true);
      
      // Wait for image to load in DOM to use for TF.js
      setTimeout(async () => {
         try {
            // Step 1: Local Detection (Fastest feedback)
            const localResult = await classifyFood(imageRef.current);
            console.log("Local detection:", localResult.name);

            // Step 2: Backend Detailed Analysis
            try {
              const { data } = await analysisAPI.analyze(localResult.name, selectedGoal || 'general');
              // Merge results: keep confidence from local, get everything else from backend
              onResult({
                ...data,
                confidence: localResult.confidence,
                impact: data.reason || localResult.impact // ensure impact field is populated
              });
            } catch (apiErr) {
              console.warn("Backend analysis failed, falling back to local data", apiErr);
              onResult(localResult);
            }

         } catch (err) {
            console.error("Classification failed:", err);
         } finally {
            setLoading(false);
         }
      }, 500);
    };
    reader.readAsDataURL(file);
  };

  const reset = () => {
    setImagePreview(null);
    onReset();
  };

  return (
    <div className="scanner-container">
      {!imagePreview ? (
        <div 
          className="upload-box"
          onClick={() => fileInputRef.current.click()}
        >
          <div className="pulse-icon">
            <Camera size={48} strokeWidth={1.5} />
          </div>
          <h2>Analyze Your Meal</h2>
          <p>Snap a photo or upload an image to see nutritional insights</p>
          <button className="primary-btn">
            <Upload size={18} style={{ marginRight: '8px' }} />
            Choose Food Image
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
        </div>
      ) : (
        <div className="preview-container">
          <img 
            ref={imageRef}
            src={imagePreview} 
            alt="Food preview" 
            className="food-preview-img"
          />
          {loading && (
            <div className="loader-overlay glass">
              <RefreshCw className="spin" size={32} />
              <p>Analyzing Ingredients & Goal Syncing...</p>
            </div>
          )}
          {!loading && (
            <button className="reset-btn glass" onClick={reset}>
              <RefreshCw size={16} /> Scan Another
            </button>
          )}
        </div>
      )}

      <style jsx>{`
        .scanner-container {
          width: 100%;
          max-width: 600px;
          margin: 0 auto 2rem;
        }
        .upload-box {
          border: 2px dashed var(--border);
          border-radius: 2rem;
          padding: 3rem 2rem;
          text-align: center;
          cursor: pointer;
          background: white;
          transition: all 0.3s ease;
        }
        .upload-box:hover {
          border-color: var(--primary);
          background: var(--primary-light);
        }
        .pulse-icon {
          color: var(--primary);
          margin-bottom: 1.5rem;
          animation: pulse 2s infinite;
        }
        .upload-box h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .upload-box p {
          color: var(--text-muted);
          margin-bottom: 2rem;
        }
        .primary-btn {
          background: var(--primary);
          color: white;
          padding: 0.8rem 1.5rem;
          border-radius: 2rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
        }
        .preview-container {
          position: relative;
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          aspect-ratio: 4/3;
        }
        .food-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .loader-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.7);
          gap: 1rem;
          font-weight: 600;
          color: var(--secondary);
        }
        .spin {
          animation: rotate 2s linear infinite;
          color: var(--primary);
        }
        .reset-btn {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          padding: 0.6rem 1rem;
          border-radius: 2rem;
          font-weight: 600;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--secondary);
          border: 1px solid rgba(0,0,0,0.1);
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Scanner;

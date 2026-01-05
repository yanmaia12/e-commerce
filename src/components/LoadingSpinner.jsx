function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px', width: '100%' }}>
      <div className="spinner"></div>
      <style>{`
        .spinner {
          width: 40px; 
          height: 40px; 
          border: 3px solid #f3f3f3; 
          border-top: 3px solid #3b82f6; 
          border-radius: 50%; 
          animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default LoadingSpinner;
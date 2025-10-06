import React, { useState } from 'react';

const CookieBanner = ({ show, onAccept }) => {
  if (!show) return null;
  return (
    <div style={{position:'fixed', bottom:0, left:0, width:'100%', zIndex:2000}}>
      <div className="alert alert-dark d-flex align-items-center justify-content-between m-0 rounded-0 shadow-lg" style={{background:'#222', color:'#fff'}}>
        <div>
          <i className="bi bi-cookie me-2 fs-4"></i>
          This website uses cookies to enhance your experience. By continuing, you agree to our use of cookies.
        </div>
        <button className="btn btn-warning fw-bold px-4" onClick={onAccept}>Accept</button>
      </div>
    </div>
  );
};

export default CookieBanner;

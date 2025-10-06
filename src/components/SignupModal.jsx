import React, { useState } from 'react';


const SignupModal = ({ show, onClose, onSignup }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [registered, setRegistered] = useState(false);
  const [signin, setSignin] = useState({ email: '', password: '' });
  const [signinError, setSigninError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required.');
      return;
    }
    setError('');
    setRegistered(true);
  };

  const handleSigninChange = (e) => {
    const { name, value } = e.target;
    setSignin(f => ({ ...f, [name]: value }));
  };

  const handleSignin = (e) => {
    e.preventDefault();
    // For demo, just check email/password match registration
    if (signin.email !== form.email || signin.password !== form.password) {
      setSigninError('Invalid email or password.');
      return;
    }
    setSigninError('');
    onSignup({ name: form.name, email: form.email });
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{background: 'rgba(0,0,0,0.4)'}}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">{registered ? 'Sign In' : 'Register'}</h5>
            <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {!registered ? (
              <form onSubmit={handleRegister} autoComplete="off">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
                </div>
                {error && <div className="alert alert-danger py-2">{error}</div>}
                <button type="submit" className="btn btn-primary w-100 fw-bold">Register</button>
              </form>
            ) : (
              <form onSubmit={handleSignin} autoComplete="off">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={signin.email} onChange={handleSigninChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={signin.password} onChange={handleSigninChange} required />
                </div>
                {signinError && <div className="alert alert-danger py-2">{signinError}</div>}
                <button type="submit" className="btn btn-primary w-100 fw-bold">Sign In</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;

import React, { useState } from 'react';

export default function Login({ setIsLoggedIn, setCurrentTab }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
      setCurrentTab('home');
    } else {
      alert('Mohon isi email dan password!');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow p-4 rounded-4 bg-white border-top border-primary border-4">
            <div className="text-center mb-4">
              <i className="bi bi-droplet-half text-primary" style={{ fontSize: '3rem' }}></i>
              <h4 className="fw-bold mt-2">Masuk ke WashUp</h4>
              <p className="text-muted small">Akses status laundry Anda secara real-time</p>
            </div>
            <form onSubmit={handleLoginSubmit}>
              <div className="mb-3">
                <label className="form-label text-dark fw-medium">Alamat Email</label>
                <input type="email" className="form-control" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
              </div>
              <div className="mb-3">
                <label className="form-label text-dark fw-medium">Password</label>
                <input type="password" className="form-control" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <button type="submit" className="btn btn-primary w-100 text-white fw-bold py-2 rounded-pill mt-3 shadow-sm">Masuk</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
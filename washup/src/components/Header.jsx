import React from 'react';

export default function Header({ currentTab, setCurrentTab, isLoggedIn, setIsLoggedIn }) {
  return (
    <header className="bg-white shadow-sm sticky-top">
      <nav className="navbar navbar-expand-lg navbar-light container py-3">
        <a className="navbar-brand d-flex align-items-center fw-bold text-primary fs-3" href="#" onClick={(e) => { e.preventDefault(); setCurrentTab('home'); }}>
          <i className="bi bi-droplet-half me-2"></i>WashUp
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2 text-center mt-3 mt-lg-0">
            <li className="nav-item">
              <button className={`nav-link btn w-100 ${currentTab === 'home' ? 'text-primary fw-bold' : ''}`} onClick={() => setCurrentTab('home')}>Home</button>
            </li>

            {/* ====== MENU DROPDOWN LAYANAN SESUAI GAMBAR ====== */}
            <li className="nav-item dropdown">
              <button 
                className={`nav-link btn w-100 dropdown-toggle ${currentTab.startsWith('layanan') ? 'text-primary fw-bold' : ''}`} 
                id="navbarDropdown" 
                role="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
              >
                Layanan
              </button>
              <ul className="dropdown-menu border-0 shadow text-center text-lg-start" aria-labelledby="navbarDropdown">
                <li><button className="dropdown-item py-2" onClick={() => setCurrentTab('layanan-express')}>Laundry Express</button></li>
                <li><button className="dropdown-item py-2" onClick={() => setCurrentTab('layanan-karpet')}>Laundry Karpet</button></li>
                <li><button className="dropdown-item py-2" onClick={() => setCurrentTab('layanan-kiloan')}>Laundry Kiloan</button></li>
                <li><button className="dropdown-item py-2" onClick={() => setCurrentTab('layanan-bayi')}>Laundry Perlengkapan Bayi</button></li>
                <li><button className="dropdown-item py-2" onClick={() => setCurrentTab('layanan-premium')}>Laundry Satuan Premium</button></li>
                <li><button className="dropdown-item py-2" onClick={() => setCurrentTab('layanan-shoesbag')}>Shoes Bag Care</button></li>
              </ul>
            </li>

            <li className="nav-item">
              <button className={`nav-link btn w-100 ${currentTab === 'tentang' ? 'text-primary fw-bold' : ''}`} onClick={() => setCurrentTab('tentang')}>Tentang Kami</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link btn w-100 ${currentTab === 'kontak' ? 'text-primary fw-bold' : ''}`} onClick={() => setCurrentTab('kontak')}>Hubungi Kami</button>
            </li>
            <li className="nav-item ms-lg-3">
              {isLoggedIn ? (
                <button className="btn btn-outline-danger w-100 px-4 rounded-pill shadow-sm" onClick={() => setIsLoggedIn(false)}>
                  <i className="bi bi-box-arrow-right me-1"></i> Logout
                </button>
              ) : (
                <button className="btn btn-primary w-100 px-4 rounded-pill shadow-sm text-white" onClick={() => setCurrentTab('login')}>
                  <i className="bi bi-box-arrow-in-right me-1"></i> Login
                </button>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
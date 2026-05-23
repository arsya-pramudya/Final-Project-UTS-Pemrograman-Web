import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Layanan from './components/Layanan';
import TentangKami from './components/TentangKami';
import HubungiKami from './components/HubungiKami';
import Login from './components/Login';
import Footer from './components/Footer';

function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Fungsi Logika Menampilkan Halaman Secara Dinamis
  const renderMainContent = () => {
    // Jika nama tab diawali kata 'layanan', arahkan ke komponen Layanan bawaan sub-nya
    if (currentTab.startsWith('layanan')) {
      return <Layanan jenisLayanan={currentTab} />;
    }

    switch (currentTab) {
      case 'home':
        return <Home setCurrentTab={setCurrentTab} />;
      case 'tentang':
        return <TentangKami />;
      case 'kontak':
        return <HubungiKami />;
      case 'login':
        return <Login setIsLoggedIn={setIsLoggedIn} setCurrentTab={setCurrentTab} />;
      default:
        return <Home setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light text-dark">
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        isLoggedIn={isLoggedIn} 
        setIsLoggedIn={setIsLoggedIn} 
      />

      <main className="flex-grow-1">
        {renderMainContent()}
      </main>

      <Footer />
    </div>
  );
}

export default App;
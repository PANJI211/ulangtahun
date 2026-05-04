import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage'
import Latter from './components/Latter'
import Music from './components/Music'
import PhotoBox from './components/PhotoBox'

// Komponen pembungkus untuk halaman yang bisa di-scroll
const MainContent = () => {
  return (
    <div className="bg-[#1A1A1A] min-h-screen overflow-hidden ">
      <Latter />
      <PhotoBox />
      <Music />
      
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman utama: Hanya muncul saat pertama kali buka (/) */}
        <Route path="/" element={<HomePage />} />

        {/* Halaman konten: Muncul setelah klik kunci (/letter) */}
        {/* Di sini Latter, Music, dan PhotoBox digabung agar bisa di-scroll */}
        <Route path="/letter" element={<MainContent />} />
      </Routes>
    </Router>
  )
}

export default App
import { HashRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import './App.css'
import Announcement from './Announcement'
import TravelInfo from './TravelInfo'
import Schedule from './Schedule'
import Registry from './Registry'
import ScrollToTop from './ScrollToTop'
import GuestInfo from './GuestInfo'
import Colors from './Colors'
import Gallery from './Gallery'
import GallerySelect from './GallerySelect';

function App() {
  const [fallingImages, setFallingImages] = useState([]);
  const nextImageId = useRef(0);

  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;
      if (
        event.key.toLowerCase() !== 'f' ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        (target instanceof Element &&
          target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]'))
      ) {
        return;
      }

      const newImages = Array.from({ length: 24 }, (_, index) => ({
        id: nextImageId.current++,
        src: index % 2 === 0 ? '/images/icons/frog-icon.png' : '/images/icons/white-heart.png',
        left: Math.random() * 100,
        size: 28 + Math.random() * 32,
        duration: 2.5 + Math.random() * 2.5,
        delay: Math.random() * 0.8,
        rotation: Math.random() * 720 - 360,
      }));

      setFallingImages((images) => [...images, ...newImages]);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);


  return (
    <div className="app-shell">
      <div className="frog-rain" aria-hidden="true">
        {fallingImages.map((image) => (
          <img
            key={image.id}
            className="falling-image"
            src={image.src}
            alt=""
            draggable="false"
            onAnimationEnd={() =>
              setFallingImages((images) => images.filter((currentImage) => currentImage.id !== image.id))
            }
            style={{
              left: `${image.left}%`,
              width: `${image.size}px`,
              animationDuration: `${image.duration}s`,
              animationDelay: `${image.delay}s`,
              '--frog-rotation': `${image.rotation}deg`,
            }}
          />
        ))}
      </div>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"//Main site also routes to Announcement
            element={
              <Announcement />
            }
          />  


          <Route
            path="/announcement"
            element={
              <Announcement />
            }
          />

          <Route
            path="/travel"
            element={
              <TravelInfo />
            }
          />

          <Route
            path="/schedule"
            element={
              <Schedule />
            }
          />


          <Route
            path="/registry"
            element={
              <Registry />
            }
          />
          <Route
            path="/guestinfo"
            element={
              <GuestInfo />
            }
          />

          <Route
            path="/guest-info"
            element={
              <GuestInfo />
            }
          />

          <Route
            path="/colors"
            element={
              <Colors />
            }
          />

          <Route
            path="/gallery"
            element={
              <GallerySelect />
            }
          />

          <Route
            path="/gallery/:collection"
            element={
              <Gallery />
            }
          />

        </Routes>

      </Router>




    </div>
  );
}

export default App

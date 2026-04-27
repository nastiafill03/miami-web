import './App.css';
import FirstBlock from './pages/firstBlock/FirstBlock.jsx';
import AboutBlock from './pages/aboutBlock/AboutBlock.jsx';
import GalleryBlock from './pages/galleryBlock/GalleryBlock.jsx';
import TestimonialsBlock from './pages/testimonialsBlock/TestimonialsBlock.jsx';
import ContactUsBlock from './pages/contactUsBlock/СontactUsBlock.jsx';
import Footer from './commons/footer/Footer.jsx';

export default function App() {
  return (
    <div>
      <FirstBlock />
      <AboutBlock />
      <GalleryBlock />
      <TestimonialsBlock />
      <ContactUsBlock />
      <Footer />
    </div>
  );
}

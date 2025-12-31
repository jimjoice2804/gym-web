import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import GoogleMap from './components/GoogleMap';
import FloatingButtons from './components/FloatingButtons';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Packages />
        <Gallery />
        <GoogleMap />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;

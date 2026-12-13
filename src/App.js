import logo from './logo.svg';
import './App.css';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Bottom from './components/bottom/Bottom';
import Services from './components/services/Services';

function App() {
  return (
    <div className="App">
      <Navbar />
      <br />
      <Footer />
      <br />
      <Services />
      <br />
      <Bottom />

    </div>
  );
}

export default App;

import logo from './logo.svg';
import './App.css';
import Header from '/components/Header'
import Footer from '/components/Footer'
import Navigation from '/components/Navigation'
import Content from '/components/Content'

function App() {
  return (
    <div className="App">
      <Header />
      <Navigation />
      <Content />
      <Footer />
    </div>
  );
}

export default App;

import './App.css'
import logo from './assets/logo.svg'

function App() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <img src={logo} alt="Logo" className="hero-logo" />
        <h1>We're launching soon</h1>
        <p>Something great is on the way. Stay tuned.</p>
      </div>
    </section>
  )
}

export default App
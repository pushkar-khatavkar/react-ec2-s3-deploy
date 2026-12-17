import './App.css';
import Date from './Date';
import Clock from './Clock';

function App() {
  return (
    <div className="App">
      <header>
        <a className="brand" href="https://cloudkida.com">Cloud<span>Kida</span></a>
        <a className="nav" href="https://prod.cloudkida.com/login">Log in</a>
      </header>
      <main>
        <p className="eyebrow">Hands-on cloud labs</p>
        <h1>Learn by doing real hands-on labs</h1>
        <p className="lead">Practice AWS, Linux and Windows on real cloud infrastructure.</p>
        <a className="cta" href="https://prod.cloudkida.com/signup">Start learning</a>
        <section className="card">
          <div><h2>Today</h2><Date /></div>
          <div><h2>Time now</h2><Clock /></div>
        </section>
      </main>
      <footer>© CloudKida Pvt Ltd · <a href="https://cloudkida.com">cloudkida.com</a></footer>
    </div>
  );
}

export default App;

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header className="header">
        <div className="rect peach"></div>
        <div className="rect split">
          <div className="split-left"></div>
          <div className="split-right"></div>
        </div>
        <div className="rect peach"></div>
      </header>

      <main className="body">
        <div className="left big bodybg"></div>
        <div className="right">
          <div className="small bodybg"></div>
          <div className="small bodybg"></div>
        </div>
      </main>

      <footer className="footer">
        <div className="rect purple"></div>
        <div className="box peach"></div>
        <div className="box peach"></div>
        <div className="rect purple"></div>
      </footer>
    </div>
  );
}

export default App;

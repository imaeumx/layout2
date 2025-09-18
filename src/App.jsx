import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function HeaderSplit(props) {
  return (
    <div className="rect split">
      <div className="split-left">{props.firstName}</div>
      <div className="split-right">{props.lastName}</div>
    </div>
  )
}

function FooterBox(props) {
  return (
    <>
      <div className="box peach">{props.leftText}</div>
      <div className="box peach">{props.rightText}</div>
    </>
  )
}


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header className="header">
        <div className="rect peach"></div>
        <HeaderSplit firstName="Alizah" lastName="Henson" />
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
        <FooterBox leftText="C-PCIT9" rightText="IT3A" />
        <div className="rect purple"></div>
      </footer>
    </div>
  );
}

export default App;

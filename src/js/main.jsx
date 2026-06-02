import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import SecondsCounter from './components/SecondsCounter.jsx';

const root = ReactDOM.createRoot(document.getElementById("root"));

let counter = 0;
let interval = null;

// Start counter function
export const setMyInterval = () => {
    if (interval != null) return;
    interval = setInterval(() => {
    counter++;
    root.render(<SecondsCounter seconds={counter}/>)
  }, 1000)
}

// Stop counter function
export const clearMyInterval = () => {
  clearInterval(interval);
  interval = null;
}

// Restart counter function
export const restartMyInterval = () => {
  clearMyInterval()
  counter = 0
  root.render(<SecondsCounter seconds={counter} />)
}

root.render(<SecondsCounter seconds={counter} />)


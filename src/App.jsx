import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }
    addEventListener('resize', handleResize);
  }, []);

  return (
    <div>
      <h1>Create a component that displays the current window width</h1>
      <h2>Window width: {width}px</h2>
    </div>
  )
}
export default App

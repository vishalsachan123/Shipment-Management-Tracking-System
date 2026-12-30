import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import axios from 'axios'
import './App.css'

function App() {
  const [statusi, setStatus] = useState('')
  const get_data = async()=>{
	  const data = await axios.get("http://127.0.0.1:8000/home")
	  console.log(data)
	  setStatus(data.data.status)
	  
  }
  return (
    <>
	  <button onClick={get_data}>Get Data</button>
	  <h1>{statusi}..</h1>
	
</>
  );
             
}

export default App

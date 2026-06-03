
import { Route, Routes   } from 'react-router-dom'
import './App.css'
import Besh from './besh'
import Ikki from './ikki'
import Uch from './uch'
import Tor from './tor'
import Bir from './bir'
function App() {


  return (
    <>
    <div className="baxa">
         <h1 className='as'>Super delicious</h1>
    <header>
   
      <a href="/1"><img src="./1.jpg" alt="" /></a>
    <a href="/2"><img src="./2.jpg" alt="" /></a>
    <a href="/3"><img src="./3.jpg" alt="" /></a>
    <a href="/4"><img src="./4.jpg" alt="" /></a>
    <a href="/5"><img src="./5.jpg" alt="" /></a>
    
    </header><br />
    <div  className='nams'>
      <a href=""><img src="./10.png" alt="" /></a>
      <a href=""><img src="./11.png" alt="" /></a>
    </div>
    </div>
    <Routes>
    <Route path='/1'element={<Bir/>} />
    <Route path='/2'element={<Ikki/>} />
     <Route path='/3'element={<Uch/>} />
    <Route path='/4'element={<Tor/>} />
    <Route path='/5'element={<Besh/>} />

  </Routes>
    </>
  )
}

export default App

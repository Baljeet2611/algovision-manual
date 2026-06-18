import { BrowserRouter, Routes, Route } from 'react-router-dom'
 import Home from './pages/Home.jsx' 
 import Explore from './pages/Explore.jsx' 
 import Visualizer from './pages/Visualizer.jsx'

 export default function App() { 
  return (
     <BrowserRouter> 
     <Routes>
       <Route path="/" element={<Home />} /> 
       <Route path="/algorithms" element={<Explore />} /> 
       <Route path="/visualizer/:id" element={<Visualizer />} />
       </Routes>
        </BrowserRouter>
       ) }
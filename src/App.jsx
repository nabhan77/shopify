
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Landing from './pages/Landing'
import View from './pages/View'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'

function App() {

  return (
    <>
      
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/view/:id' element={<View/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
      </Routes>
      
      <Footer/>
    </>
  )
}

export default App

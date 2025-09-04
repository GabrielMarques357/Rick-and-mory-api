import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import RickAndMorty from './pages/Rick-and-Morty'
import Home from './pages/Home'



function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/rick-and-morty' element={<RickAndMorty/>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

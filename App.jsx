import { Routes, Route } from 'react-router-dom'
import Header from './Component/Header'
import Home from './Component/Home'
import Contact from './Component/Contact'
// import About from './Pages/About'
// import Services from './Pages/Services'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/contact' element={<Contact/>}></Route>
        {/* <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} /> */}
      </Routes>
    </>
  )
}

export default App

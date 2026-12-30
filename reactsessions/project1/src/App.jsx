import React from 'react'
import Counter from './components/Counter'
import CounterNew from './components/CounterNew'
import Heading from './components/Heading'
import Menubar from './components/Menubar'
import ShowProducts from './components/ShowProducts'
import Calculator from './components/Calculator'
import Calculator1 from './components/Calculator1'
import Calculator2 from './components/Calculator2'
import ShowProducts1 from './components/ShowProducts1'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import LandingPage from './components/LandingPage'
import ShowProducts2 from './components/ShowProducts2'
import SingleProduct from './components/SingleProduct'
import SingleProduct1 from './components/SingleProduct1'
const App = () => {
  return (
    <>
      <Router>
            <Menubar/>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/counter" element={<Counter />} />
              <Route path="/calci" element={<Calculator2 />} />
              <Route path="/shop" element={<ShowProducts2 />} />
              <Route path="/single/:prodid" element={<SingleProduct1 />} />
            </Routes>

      </Router>
    </>
  )
}

export default App
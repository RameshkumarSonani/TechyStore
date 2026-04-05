import Navbar from './Components/Navbar'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Layout from './Components/Layout'
import About from './Pages/About'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import ProductDetails from './Pages/ProductDetails'
import CartPage from './Pages/CartPage'
import FAQs from './Pages/FAQs'
import Contact from './Pages/Contact'


function App() {

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="about" element={<About />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="/FAQs" element={<FAQs />} />
            <Route path="/Contact" element={<Contact />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App

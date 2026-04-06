import{BrowserRouter as Routers,Routes,Route} from 'react-router-dom'
import Nav from '../Navbars/Nav'
import Home from '../components/Home'
import Product from '../components/Product'
import Card from '../components/Card'
import Login from '../components/Login'
const Approute = () => {
  return (
    <div>
        <Routers>
            <Nav/>
            <Routes>
                
                <Route  path="/home" element={<Home/>}/>
                <Route  path="/product" element={<Product/>}/>
                <Route  path="/cart" element={<Card/>}/>
                <Route path='/login' element={<Login/>}/>
            </Routes>
        </Routers>
    </div>
  )
}
export default Approute

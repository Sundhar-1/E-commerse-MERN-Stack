
import TodoApp from "./components/TodoApp.jsx";
import Login from './components/login.jsx';
import Home from './components/home.jsx';
import Products from "./components/products.jsx";
import Signup from "./components/signup.jsx";
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import ProductDeatails from "./components/ProductDeatails.jsx";
import Productlist from "./components/productlist.jsx";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar.jsx';
import Notfound from "./components/notfound.jsx";
import NewProduct from "./components/newProduct.jsx";
import UpdateProduct from "./components/UpdateProduct.jsx";
import Whishlist from "./components/Whishlist.jsx"
import Footer from "./components/footer.jsx";

if(!localStorage.getItem("cart")){
  localStorage.setItem("cart",JSON.stringify([]))
}

function App() {

  return (
      <div className="App">
        <Router>
          <Navbar/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/products" element={<Products/>}>
              <Route index element={<Productlist/>}/>
              <Route path="list" element={<Productlist/>}/>
              <Route path="details" element={<ProductDeatails/>}/>
            </Route>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/todoApp" element={<TodoApp/>}/>
            <Route path="/newProducts" element={<NewProduct/>}/>
            <Route path="/updateproduct/:id" element={<UpdateProduct/>}/>
            <Route path="/whishlist" element={<Whishlist/>}/>
            <Route path="*" element={<Notfound/>}/>
          </Routes>
          <Footer/>
        </Router>
      </div>
  );
};

export default App;

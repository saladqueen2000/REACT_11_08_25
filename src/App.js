import "./App.css";

import {
  BrowserRouter as Router,
  Route,
  Link,
  NavLink,
  BrowserRouter,
  Routes,
} from "react-router-dom";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <BrowserRouter>
      <div className="topnav">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </div>

      <Routes>
        <Route index element={<Home />}></Route>
        <Route path="products" element={<ProductList />}></Route>
        <Route
          path="/products/:id"
          element={<ProductDetail />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router";
import Dashboard from './pages/Dashboard.jsx';
//import Products from "./pages/Products.jsx";
//import AddProduct from "./pages/AddProduct.jsx";
//import ExpiringSoon from "./pages/ExpiringSoon.jsx";
//import Settings from "./pages/Settings.jsx";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        {/* <Route path="/products" element={<Products />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/expiring-soon" element={<ExpiringSoon />} />
        <Route path="/settings" element={<Settings />} /> */}

      </Routes>
    </Router>
  )
}


export default App;
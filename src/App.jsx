import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListProduct from "./ListProduct";
import ProductDetail from "./ProductDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/list-product" element={<ListProduct />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

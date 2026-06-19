import {useEffect, useState} from "react";
import "./App.css";
function App() {
  let [products, setproducts] = useState([]);

  async function getProducts(){
  let response = await fetch("https://fakestoreapi.com/products");
  let data = await response.json();
  setproducts(data);
}

  useEffect(()=>{getProducts();}, []);
  return (
  <div className="container">
    {products.map((product) => (
      <div className="card" key={product.id}>
        <img src={product.image} alt={product.title} />
        <h2>{product.title}</h2>
        <p className="price">${product.price}</p>
        <p className="desc">{product.description}</p>
      </div>
    ))}
  </div>
);
}

export default App
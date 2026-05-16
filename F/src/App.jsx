import { useState, useEffect } from 'react'
import './App.css'
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]); // plural makes more sense

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <img src={product.image} alt={product.title} width="150" />
        </div>
      ))}
    </div>
  );
}

export default App;


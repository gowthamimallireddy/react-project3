

import { useEffect, useState } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const getData = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    };

    getData();
  }, []);

  return (
    <div>
      <h2>Products</h2>

      {products.map((item) => {
        // Destructure here
        const { id, title, price, image } = item;

        return (
          <div key={id} style={{ marginBottom: "20px" }}>
            <img src={image} alt={title} width={100} />
            <h3>{title}</h3>
            <p>Price: ${price}</p>
          </div>
        );
      })}
    </div>
  );
}

export default App;



import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "./cartSlice";

function App() {

  const [products, setProducts] = useState([]);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  return (
    <div>

      <h2>Products</h2>

      {products.map((product) => (
        <div key={product.id}>
          {product.title} - ${product.price}
          <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
        </div>
      ))}

      <hr />

      <h2>Cart</h2>

      {cartItems.map((item) => (
        <div key={item.id}>
          {item.title}

          <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
        </div>
      ))}

    </div>
  );
}

export default App;
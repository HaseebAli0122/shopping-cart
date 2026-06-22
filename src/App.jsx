import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartItem from "./components/CartItem";
import products from "./data/products";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar count={cartCount} />

      <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-4 gap-6">
        
        {/* Products */}

        <div className="lg:col-span-3">
          <h2 className="text-3xl font-bold mb-6">
            Products
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        </div>

        {/* Cart */}

        <div className="bg-white p-5 rounded-xl shadow-lg h-fit">
          <h2 className="text-2xl font-bold mb-4">
            Cart ({cartCount})
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              Your cart is empty
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                />
              ))}

              <div className="border-t pt-4 mt-4">
                <h3 className="text-xl font-bold">
                  Total: ${totalPrice}
                </h3>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
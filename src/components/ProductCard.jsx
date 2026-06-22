const ProductCard = ({
  product,
  addToCart,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
      
      <img
        src={product.image}
        alt={product.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold">
          {product.title}
        </h2>

        <p className="text-indigo-600 text-xl font-bold mt-2">
          ${product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="w-full mt-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg hover:opacity-90"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
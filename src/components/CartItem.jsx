const CartItem = ({
  item,
  increaseQty,
  decreaseQty,
}) => {
  return (
    <div className="border-b py-4">
      <h3 className="font-semibold text-lg">
        {item.title}
      </h3>

      <p className="text-indigo-600">
        ${item.price}
      </p>

      <div className="flex items-center gap-3 mt-3">
        
        <button
          onClick={() => decreaseQty(item.id)}
          className="w-8 h-8 bg-red-500 text-white rounded hover:bg-red-600"
        >
          -
        </button>

        <span className="font-bold text-lg">
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQty(item.id)}
          className="w-8 h-8 bg-green-500 text-white rounded hover:bg-green-600"
        >
          +
        </button>

      </div>

      <p className="mt-2 font-medium">
        Subtotal: $
        {item.price * item.quantity}
      </p>
    </div>
  );
};

export default CartItem;
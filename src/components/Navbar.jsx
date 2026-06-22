const Navbar = ({ count }) => {
  return (
    <nav className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-5 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between">
        
        <h1 className="text-2xl font-bold">
          Shopping Cart
        </h1>

        <div className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold">
          Cart ({count})
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
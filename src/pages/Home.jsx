import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-lg text-center">
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Welcome to <span className="text-indigo-600">Kenny Store we love you</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 mb-8">
          Your one-stop solution for amazing products.  
          Sign up today and explore endless possibilities.
        </p>

        {/* Button */}
        <Link
          to="/register"
          className="inline-block px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition duration-300 ease-in-out"
        >
          🚀 Get Started
        </Link>
      </div>
    </div>
  );
}

export default Home;

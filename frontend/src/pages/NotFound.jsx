import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50">
    <h1 className="text-7xl font-bold text-blue-600">404</h1>
    <p className="text-slate-600 mt-3">Page not found.</p>
    <Link to="/" className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-xl">
      Go Home
    </Link>
  </div>
);

export default NotFound;
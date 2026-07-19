import { Link } from "react-router-dom";
import { FiArrowLeft, FiSearch } from "react-icons/fi";

const NotFound = () => (
  <div className="container-px mx-auto max-w-2xl py-28 text-center">
    <p className="font-display font-bold text-[120px] leading-none text-mold/8 select-none">
      404
    </p>
    <div className="mt-2">
      <h1 className="text-2xl md:text-3xl font-display font-bold text-mold">
        Page not found
      </h1>
      <p className="text-clay-muted mt-3 max-w-md mx-auto text-sm leading-relaxed">
        The page you're looking for may have been moved, renamed, or never existed.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
        <Link to="/" className="btn-primary gap-2">
          <FiArrowLeft size={15} /> Back to home
        </Link>
        <Link to="/shop" className="btn-outline gap-2">
          <FiSearch size={15} /> Browse products
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;

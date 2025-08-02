import { Link } from "react-router";

const Logo = () => {
  return (
    <div className="flex items-center">
      <div className="flex-shrink-0">
        <Link to={"/home"} className="text-white text-xl">
          RustRetail
        </Link>
      </div>
    </div>
  );
};

export default Logo;

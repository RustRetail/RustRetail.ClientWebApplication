import { Link } from "react-router";

const NotFound = () => {
  return (
    <>
      <h1 className="text-4xl font-bold z-0">404 - Page Not Found</h1>
      <p className="mt-2">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to={"/home"}
        className="mt-2 bg-palette-1 border-2 border-palette-1 hover:bg-transparent hover:text-palette-1 text-palette-3 py-2 px-4 rounded-full transition duration-300"
      >
        Go back to Home
      </Link>
    </>
  );
};

export default NotFound;

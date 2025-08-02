import { Link } from "react-router";
import RegisterForm from "../../features/auth/components/RegisterForm";

const Register = () => {
  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <div className="w-full max-w-md mb-1 p-6 bg-palette-3 rounded-lg shadow-xl">
        <h1 className="text-4xl text-center text-palette-1">Register</h1>
        <RegisterForm />
        <p className="mt-4 text-center">
          Already have an account, click{" "}
          <Link
            to="/auth/login"
            className="text-palette-1 font-semibold hover:text-palette-2 hover:underline transition duration-200"
          >
            here
          </Link>{" "}
          to login!
        </p>
      </div>
    </div>
  );
};

export default Register;

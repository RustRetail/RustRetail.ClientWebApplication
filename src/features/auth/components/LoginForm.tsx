import React, { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useNavigate } from "react-router";
import { isValueResult } from "../../../types/apiResult";
import { useDispatch } from "react-redux";
import { login } from "../../../store/authSlice";
import Button from "../../../components/utils/Button";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const loginResult = await useLogin({ email, password });
    setLoading(false);

    if (isValueResult(loginResult)) {
      dispatch(login(loginResult.data.accessToken));
      navigate("/home");
    } else {
      setError(loginResult.detail);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col">
        <label className="font-bold text-palette-1 block">Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
          className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-full"
        />
      </div>
      <div className="flex flex-col">
        <label className="font-bold text-palette-1 block">Password</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
          className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-full"
        />
      </div>
      {error && (
        <div className="text-red-600 my-1 text-center font-semibold">
          <p>{error}</p>
        </div>
      )}
      <Button label="Login" type="submit" disabled={loading} />
    </form>
  );
};

export default LoginForm;

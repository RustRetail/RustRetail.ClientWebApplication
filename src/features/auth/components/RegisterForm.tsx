import React, { useState } from "react";
import useRegister from "../hooks/useRegister";
import { getFirstValidationError, isResult } from "../../../types/apiResult";
import { useNavigate } from "react-router";
import Button from "../../../components/utils/Button";

const RegisterForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const registerResult = await useRegister({
      email,
      password,
      confirmPassword,
      username,
    });
    setLoading(false);
    if (isResult(registerResult)) {
      navigate("/auth/login");
    } else {
      setError(getFirstValidationError(registerResult) ?? "");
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
      <div className="flex flex-col">
        <label className="font-bold text-palette-1 block">
          Confirm Password
        </label>
        <input
          type="password"
          name="confirm-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          disabled={loading}
          className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-full"
        />
      </div>
      <div className="flex flex-col">
        <label className="font-bold text-palette-1 block">Username</label>
        <input
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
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
      <Button label="Register" disabled={loading} type="submit" />
    </form>
  );
};

export default RegisterForm;

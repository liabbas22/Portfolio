import React, { useState } from "react";
import { loginAdminAPI } from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify'
const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginAdminAPI(form);
      localStorage.setItem("adminToken", res.data.token);
      toast.success('Admin Login Successfully!')
      navigate("/admin");
    } catch(error) {
      toast.error("Invalid credentials");
      console.log("Error:",error);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-dark border border-gray-700 rounded-xl p-6 w-full max-w-md space-y-4"
      >
        <h2 className="text-xl text-primary font-bold text-center">
          Admin Login
        </h2>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="w-full px-3 py-2 bg-dark border border-gray-700 rounded text-white"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="w-full px-3 py-2 bg-dark border border-gray-700 rounded text-white"
        />

        <button
          disabled={loading}
          className="w-full bg-primary text- hover:text-gray-200 font-medium py-2 rounded hover:bg-yellow-600 transition-all ease-in-out duration-300"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;

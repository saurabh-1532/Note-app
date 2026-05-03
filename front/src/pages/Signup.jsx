import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm,setMenu] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", form);
      alert("Signup successful, please login");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="signup h-[80vh] w-[100vw] " onClick={()=>setMenu(false)}>
        <div className="signupForm  bg-gray-300 h-[90%] w-[30%]">
           <div className="text-center text-3xl text-blue-800 font-bold"><h1>Signup</h1></div>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full bg-white"
          />
        </div>

        <div>
          <input
          className="w-full  bg-white"
          placeholder="email"
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <input
          className="w-full  bg-white"
          placeholder="password"
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex item-center justify-center"><button type="submit" className=" bg-green-600 text-white">Sign Up</button></div>
      </form>

      <p className="text-center">
        Already have an account?{" "}
        <Link to="/login" className="sl text-blue-800 text-xl">Login</Link>
      </p>
        </div>
    </div>
  );
};

export default Signup;

import { useState } from "react";
import api from "../api/axios";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Login = () => {
  const { login,setMenu } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      console.log(res.data);
      login(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
      
      <div className="login h-[85vh] flex justify-center items-center" onClick={()=>setMenu(false)}>
       <div className="form h-[70vh] w-[86vw] bg-gray-300 rounded-2xl">
          <form onSubmit={handleSubmit} className="h-[70%]">
          <div className=" text-center"><h1 className="text-3xl font-bold  text-blue-800">Login</h1></div>
          <div className="input h-[60%] w-[100%] ">
            <div>
                <input type="email" name="email" placeholder="Email" onChange={handleChange} />
            </div>
            <div>
                <input type="password" name="password" placeholder="Password" onChange={handleChange} />
            </div>
            <div>
                <button type="submit" className="bg-green-600">Login</button>
            </div>
           
         </div>
         
    </form>
     <p className=" text-xl text-center text-black-600">
      Don’t have an account?{" "}
      <Link to="/signup" className="link text-blue-800 text-2xl">Signup</Link>
    </p>

       </div>
    </div>
    );
};

export default Login;

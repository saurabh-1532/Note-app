import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import logo from "../asset/logo.png"
const Navbar = () => {
  const { token, logout,setMenu,menu } = useUser();
   

  return (
    <div className="navbar">
       <nav>
        <div className="logo">
          <img src={logo} alt="" />
        </div>
        <ul style={{top:menu? "0":"-400px"}} >
          <li> <Link to="/" className="Li" onClick={()=>setMenu(false)}>Home</Link></li>
          {token?(<li><Link to="/dashboard" className="Li" onClick={()=>setMenu(false)}>Dashboard</Link></li>):null}
          <li className="auth">
            {!token? (<Link className="Li" to="/login" onClick={()=>setMenu(false)}>login</Link>):null}
          </li>
          <li className="auth">
            {!token? (<Link className="Li" to="/signup" onClick={()=>setMenu(false)}>signup</Link>):null}
          </li>
          <li className="auth">
            {token? (<Link className="Li text-orange-600"  onClick={logout}>logout</Link>):null}
          </li>
        </ul>
        <div className="btn">
        {token ? (
        <>
          <button onClick={logout}  className="logout">Logout</button>
        </>
      ) : (
        <>
          <button className="bg-green-600 text-white"><Link to="/login" className="Li">Login</Link></button>
          <button className="bg-amber-400  text-blue-700"><Link to="/signup" className="Li">Signup</Link></button>
        </>
      )}
       <i className="ri-menu-line" onClick={()=>{setMenu(!menu)}}></i>
      </div>
      
       
     </nav>
    </div>
  );
};

export default Navbar;

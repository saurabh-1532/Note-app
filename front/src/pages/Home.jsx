import one from "../asset/one.png"
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();
  const { token, logout,setMenu} = useUser();
  return (
    <div className="home   flex justify-center" onClick={()=>setMenu(false)}>
        <div className="w-[87%]  grid gap-2 sm:grid-cols-2 ">
          <div className="left">
            <div className="text w-[100%]">
                <div className="sm:text-justify text-center">
                  <h1>Bring <span className="text-blue-700">ideas</span> <span>to</span><br />real life</h1>
                </div>
                <div className="sm:text-justify text-center">
                  <p> Capture your thoughts, organize your projects, and never miss an idea again. 
                      From quick notes to detailed plans, keep everything in one place and access it 
                      anytime, anywhere.
                  </p>
                </div>
                <div className="sm:text-justify text-center">
              <button className=" bg-green-700" onClick={()=>navigate("/dashboard")}>Get Started</button>
               </div>
            </div>
            
          </div>
          <div className="right ">
            <div className="image w-[100%]">
              <img src={one} alt="" />
            </div>
          </div>
        </div>
    </div>
  );
};

export default Home;

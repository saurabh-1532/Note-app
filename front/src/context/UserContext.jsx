import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [menu,setMenu] = useState(true)
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [notes ,setNotes] = useState([]);
  const [title,setTitle] = useState("");
  const [content,setContent] = useState("");
  const [read,setRead] = useState({title:"",content:"",fontType:"arial"});
  
  
  useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // Optional: Fetch user details
      // api.get("/me").then(res => setUser(res.data));
    }
  }, [token]);

 useEffect(() => {
  const fetchNotes = async () => {
    if (!token) return;
    try {
      const res = await api.get("/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      }
      console.log(err.message);
    }
  };
  fetchNotes();
}, [token]);


  const handleDelete = async (id) =>{
   const shouldDelete = window.confirm("Do you want to delete the note?");
   if(!shouldDelete) return;
     try{
      const res = await api.delete(`/notes/${id}`,{
        headers:{
            Authorization: `Bearer ${token}`
          }
      });
      setNotes((prevNotes => prevNotes.filter(note => note._id !== id)));
    }catch(err){
      console.log(err.message);
    }
  }
   const handleCreateNote = async (e,fontType) =>{
     e.preventDefault();
     if(title.trim() === "" || content.trim() === "") return false;
     try{
          const res = await api.post("/notes",{title,content,fontType},
          {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
        );
       setNotes(prevNotes => [...prevNotes,res.data]);
       setTitle("");
       setContent("");
       return true;
     }catch(err){
        console.log(err.message);
        return false;
     }
   }




  const login = (newToken, userData) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    setNotes([]);
  };

  return (
    <UserContext.Provider value={{ user, token, login, logout ,setNotes,notes 
    ,handleDelete,setContent,setTitle,handleCreateNote,title,content,read,setRead,
      menu,setMenu}}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);

export default UserProvider;


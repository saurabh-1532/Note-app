import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import Card from "../components/Card";
const Dashboard = () => {
  const {notes,setMenu} = useUser();
  const navigate = useNavigate();
  return(
    <>
    <div className="note" onClick={()=>setMenu(false)}>
      <div className="add">
          <i className="ri-add-large-line" onClick={()=>navigate("/createNote")}></i>
      </div>
      {notes.length < 1 ? (
        <div className="message">
          <h1>no note found create one</h1>
      </div>
      ) : (
        <div className="cardContainer" >
           {
            notes.map(note=>(
              <Card value={note} key={note._id}/>
            ))
           }
        </div>
      )}
    </div>
    </>
  )
}
export default Dashboard;

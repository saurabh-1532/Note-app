
import { RouterProvider } from "react-router-dom";
//import Router from "./Routes/Router";
import Router from "./router/Router";
//import AdminProvider from "./Context/AdminContext";
import UserProvider, { useUser } from "./context/UserContext"; 
import "./App.css";

function App() {
  return (
    <UserProvider>
      <RouterProvider router={Router} />
    </UserProvider>
  );
}

export default App;

import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { useNavigate } from 'react-router-dom';
import { RiStarFill } from "react-icons/ri";

const Card = (note) => {
    const {read,setRead,handleDelete} = useUser();
    const navigate = useNavigate();
   

    const handleread = () =>{
         setRead({title:note.value.title,
            content:note.value.content,
            fontType:note.value.fontType});
            console.log(note);
            navigate("/note");
    }
    
    
    const colors = ["#FFCDD2", "#C8E6C9", "#BBDEFB", "#FFF9C4", "#D1C4E9"];

        const getColorForId = (id) => {
        let sum = 0;
        for (let char of id) sum += char.charCodeAt(0);
        return colors[sum % colors.length];
};
  return (
    <div className='card  w-[42vw]' style={{backgroundColor:getColorForId(note.value._id)}}>
          <div className=''  onClick={handleread}>
             <h1 style={{fontFamily:note.value.fontType}}>{note.value.title}</h1>
             <p>{new Date(note.value.createdAt).toLocaleDateString()}</p>
          </div>
          <div className='btn'>
             <button onClick={()=>handleDelete(note.value._id)}>remove</button>
          </div>
    </div>
  )
}


export default Card
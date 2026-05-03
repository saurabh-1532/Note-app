import React from 'react'
import { useUser } from '../context/UserContext'
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
const Note = () => {
    const {read,setMenu} = useUser();
    const navigate = useNavigate();
  return (
   <div className='Note' onClick={()=>setMenu(false)}>
     <div className='noteContainer' >
        <div>
            <FaArrowLeft onClick={()=>navigate('/dashboard')}  className='arrow'/>
        </div>
        <div className='title' style={{fontFamily:read.fontType}}>
            <h1>{read.title}</h1>
        </div>
        <div className='content' style={{fontFamily:read.fontType}}>
            <p>
                {read.content}
            </p>
        </div>
    </div>
   </div>
  )
}

export default Note
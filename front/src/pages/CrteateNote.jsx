import React from 'react'
import { useState } from 'react'
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const CrteateNote = () => {
    const {setTitle,setContent,title,content,handleCreateNote,setMenu} = useUser();
    const navigate = useNavigate()
    const [fontType, setFontType] = useState("Arial");
  return (
    <div className='create'  onClick={()=>setMenu(false)}>
       <div className="form">
          <div>
          <label>Select Font:</label>
        <select value={fontType} onChange={(e) => setFontType(e.target.value)} className='select'>
            <option value="'Roboto', sans-serif">Roboto</option>
            <option value="'Playwrite MX Guides', cursive">Playwrite MX Guides</option>
            <option value="'Courier Prime', monospace">Courier Prime</option>
            <option value="'Lora', serif">Lora</option>
             <option value="'Poppins', sans-serif">Poppins</option>                         
            <option value="'Montserrat', sans-serif">Montserrat</option>      
            <option value="'Caveat', cursive">Caveat</option>
            <option value="'Delicious Handrawn', cursive">Delicious Handrawn</option>                  
            <option value="'Pacifico', cursive">Pacifico</option>                       
          </select>
        </div>

           <form action="" onSubmit={async(e)=>{
            const success = await handleCreateNote(e,fontType);
            if (success) {
            setTimeout(() => {
            navigate("/dashboard");
            }, 0);
          }
        }}>
            <div style={{fontFamily:fontType}}>
              <input type="text" placeholder='title' name='title' value={title} onChange={(e)=>setTitle(e.target.value)}/>
            </div>
            <div style={{fontFamily:fontType}}><textarea name="content" id="" placeholder='enter note'  value={content} onChange={(e)=>setContent(e.target.value)}></textarea></div>
            <div className='flex justify-end'><button type='submit' className='bg-green-800 text-white'>submit</button></div>
        </form>
       </div>
    </div>
  )
}

export default CrteateNote
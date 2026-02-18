import React from 'react'
import { useNavigate } from 'react-router-dom'

function CommandCenter() {
    const navigate = useNavigate()

  return (
    <div className='CommandCenter'>
        <h1>⛔ !למפקדים בלבד</h1>
        <button onClick={()=>{
            navigate("/admin/login")
        }}
        >כניסה לאדמין</button>
    </div>
  )
}

export default CommandCenter
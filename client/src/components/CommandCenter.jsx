import React from 'react'
import { useNavigate } from 'react-router-dom'

function CommandCenter() {
    const navigate = useNavigate()

  return (
    <div>
        <h1>⛔ !למפקדים בלבד</h1>
        <input type="password" placeholder='password'/>
        <button onClick={()=>{
            navigate("/admin/login")
        }}
        >כניסה לאדמין</button>
    </div>
  )
}

export default CommandCenter
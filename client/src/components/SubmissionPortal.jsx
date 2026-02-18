import React from 'react'
import { useNavigate } from 'react-router-dom'

function SubmissionPortal() {
    const navigate = useNavigate()

  return (
    <div className='SubmissionPortal'>
        <h1>המערכת מיועדת לשליחת תלונות אנונימיות</h1>
        <button onClick={()=>{
            navigate("/submit")
        }}
        >שליחת תלונה</button>
    </div>
  )
}

export default SubmissionPortal
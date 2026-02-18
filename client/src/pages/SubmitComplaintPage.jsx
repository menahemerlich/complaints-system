import React from 'react'
import Complaint from '../components/complaint'
import Header from '../components/Header'

function SubmitComplaintPage() {
  return (
    <>
        <Header pageName="Submit Complaint Page" />
      <div className='submitComplaint'>
        <h2>שליחת תלונה אנונימית</h2>
        <Complaint />
      </div>
    </>
  )
}

export default SubmitComplaintPage
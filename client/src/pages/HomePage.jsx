import React from 'react'
import SubmissionPortal from '../components/SubmissionPortal'
import CommandCenter from '../components/CommandCenter'
import Header from '../components/Header'

function HomePage() {
    return (
        <div className='homePage'>
            <Header pageName="Home Page" />
            <SubmissionPortal/>
            <CommandCenter />
        </div>
    )
}

export default HomePage
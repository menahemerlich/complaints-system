import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import ButtonSearch from '../components/Filter';

function AdminComplaintsPage() {
    const [allComplaints, setAllComplaints] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [activeStatus, setActiveStatus] = useState('הכל');

    const statusOptions = ['אוכל', 'ציוד', 'פקודות', 'אחר', 'הכל'];

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/complaints");
                const result = await response.json();

                setAllComplaints(result.message);
                setComplaints(result.message);

            } catch (error) {
                console.error(error);
            }
        };
        fetchComplaints();
    }, []);

    return (
        <>
            <Header pageName="Admin Complaints Page" />
            <h1>רשימת תלונות</h1>
            <div className='buttonSearch'>
                {statusOptions.map((status) => (
                    <ButtonSearch
                        key={status}
                        status={status}
                        data={allComplaints}
                        setData={setComplaints}
                        activeStatus={activeStatus}
                        setActiveStatus={setActiveStatus}
                    />

                ))}
            </div>

            <div className='complaints'>
                {complaints.map((complaint) => (
                    <div key={complaint.id} id='complaint'>
                        <h3>קטגוריה: {complaint.category}</h3>
                        <p>תלונה: {complaint.message}</p>
                        <p>נוצרה ב: {complaint.createdAt}</p>
                    </div>
                ))}
            </div>
        </>
    );
}

export default AdminComplaintsPage;

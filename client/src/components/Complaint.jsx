import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Complaint() {
    const navigate = useNavigate()

    const [category, setCategory] = useState("")
    const [message, setMessage] = useState("")
    const send = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "category": category,
            "message": message
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        try {
            const response = await fetch("http://localhost:3000/api/complaints", requestOptions);
            const result = await response.json();
            console.log(result)
            alert(result.status)
            navigate("/")
        } catch (error) {
            console.error(error);
        };
    }
    return (
        <>
            <div className='copmlaint'>
                <div className='category'>
                    <p>:תחום התלונה</p>
                    <select name="" id="" onChange={(e) => setCategory(e.target.value)}>
                        <option value=""> </option>
                        <option value="אוכל">אוכל</option>
                        <option value="ציוד">ציוד</option>
                        <option value="פקודות">פקודות</option>
                        <option value="אחר">אחר</option>
                    </select>
                </div>
                <div className='message'>
                    <p>:תוכן התלונה</p>
                    <textarea rows={7} placeholder='...כתוב את התלונה שלך' onChange={(e) => setMessage(e.target.value)}></textarea>
                </div>
            </div>
            <button onClick={() => { send() }}
            >שליחה</button>
        </>
    )
}

export default Complaint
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
        <div>
            <select name="" id="" onChange={(e) => setCategory(e.target.value)}>
                <option value=""> </option>
                <option value="food">אוכל</option>
                <option value="equipment">ציוד</option>
                <option value="orders">פקודות</option>
                <option value="other">אחר</option>
            </select>
            <textarea name="" id="" placeholder='תוכן התלונה' onChange={(e) => setMessage(e.target.value)}></textarea>
            <button onClick={() => { send() }}
            >שליחה</button>
        </div>
    )
}

export default Complaint
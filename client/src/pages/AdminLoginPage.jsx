import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function AdminLoginPage() {
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const send = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "password": password
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        try {
            const response = await fetch("http://localhost:3000/api/admin/login", requestOptions);
            const result = await response.json();
            console.log(result)
            alert(result.message)
            if (result.status){
                navigate("/admin")
            } else{
                navigate("/")
            }
        } catch (error) {
            console.error(error);
        };
    }
    return (
        <div>
            <input type="password" placeholder='password' onChange={(e) => setPassword(e.target.value)} />
            <button onClick={()=>{send()}}
            >התחברות</button>
        </div>
    )
}

export default AdminLoginPage
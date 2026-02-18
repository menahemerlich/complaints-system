import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useContext } from 'react';
import { UseProvider } from '../components/ProviderContext';

function AdminLoginPage() {
    const [password, setPassword] = useState("")
    const {setConnected} = useContext(UseProvider)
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
            if (result.status) {
                setConnected(true)
                navigate("/admin")
            } else {
                navigate("/")
            }
        } catch (error) {
            console.error(error);
        };
    }
    return (
        <>
            <Header pageName="Admin Login Page" />
            <div className='AdmonLogin'>
                <h2>כניסה לאדמין</h2>
                <div>
                    <input type="password" placeholder='password' onChange={(e) => setPassword(e.target.value)} />
                    <label htmlFor=""> :סיסמא</label>
                </div>
                <div>
                    <button onClick={() => { send() }}
                    >התחברות</button>
                </div>
            </div>
        </>
    )
}

export default AdminLoginPage
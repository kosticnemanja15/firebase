'use client'

import { useState } from "react"


export default function Login(){

    const[username,setUsername] = useState(null);
    const[password,setPassword] = useState(null);

    const loginUser = async (e) => {
        e.preventDefault();
        if(username === null || password === null){
            alert("niste uneli ime ili sifru ");
            return;
        }

        const response = await fetch('/api/auth_user', {
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({
                username:username,
                password:password
            })
        });

        if(response.status !== 200){
            alert("Nesto nije uredu")
        }

        const data = await response.json();
        
        localStorage.setItem('token', data.token);
        
    }

    return <>
         <form>
            <input onChange={(e) => setUsername(e.currentTarget.value)} type="text" placeholder="Unesite vase ime"/>
            <input onChange={(e) => setPassword(e.currentTarget.value)} type="password" placeholder="Unesite vasu lozinku"/>
            <button type="button" onClick={loginUser}>Login</button>
         </form>
    </>
}
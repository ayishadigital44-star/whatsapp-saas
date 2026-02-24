"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {

 const [email, setEmail] =
   useState("");

 const [password, setPassword] =
   useState("");

 async function login() {

   await signIn("credentials", {
     email,
     password,
     redirect: true,
     callbackUrl: "/dashboard",
   });

 }

 return (

   <div>

     <h1>Login</h1>

     <input
       placeholder="email"
       onChange={(e) =>
         setEmail(e.target.value)
       }
     />

     <input
       placeholder="password"
       type="password"
       onChange={(e) =>
         setPassword(e.target.value)
       }
     />

     <button onClick={login}>
       Login
     </button>

   </div>

 );

}
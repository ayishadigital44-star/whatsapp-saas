"use client";

import { useState } from "react";

export default function CategoriesPage() {

 const [name, setName] =
   useState("");

 async function createCategory() {

   await fetch("/api/categories", {

     method: "POST",

     body: JSON.stringify({
       name,
       userId: "demo-user-id",
     }),

   });

   alert("Category created");

 }

 return (

   <div>

     <h1>Create Category</h1>

     <input
       onChange={(e) =>
         setName(e.target.value)
       }
     />

     <button onClick={createCategory}>
       Create
     </button>

   </div>

 );

}
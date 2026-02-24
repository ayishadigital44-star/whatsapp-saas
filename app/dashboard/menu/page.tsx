"use client";

import { useState } from "react";

export default function MenuPage() {

 const [name, setName] =
   useState("");

 const [price, setPrice] =
   useState("");

 async function createItem() {

   await fetch("/api/menu", {

     method: "POST",

     body: JSON.stringify({

       name,
       price: parseFloat(price),

       userId: "demo-user-id",
       categoryId: "demo-category-id",

     }),

   });

   alert("Item created");

 }

 return (

   <div>

     <h1>Create Menu Item</h1>

     <input
       onChange={(e) =>
         setName(e.target.value)
       }
     />

     <input
       onChange={(e) =>
         setPrice(e.target.value)
       }
     />

     <button onClick={createItem}>
       Create
     </button>

   </div>

 );

}
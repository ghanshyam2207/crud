import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Update = () => {

  const [data, setData] = useState([]);

  async function loadData(){
      let api = "http://localhost:8000/update"
      let response = await axios.get(api);
      setData(response.data);  
  }

  async function handleDelete(roll) {
      let api =`http://localhost:8000/deletedata?roll=${roll}`
      let response = await axios.delete(api);
      console.log(response.data)
      alert("Data are Succefully Deleted!")
      loadData()
  }

  useEffect(()=>{
      loadData();
  },[]);

  return (
     <div className="min-h-screen  from-pink-100 to-blue-100 flex items-center justify-center p-6">
       
       <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-6">
         
         <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">
            Update / Delete Students
         </h1>

         <div className="overflow-x-auto">
           <table className="w-full border-collapse">
             <thead>
               <tr className="bg-purple-500 text-white">
                 <th className="py-3 px-4 text-left">Roll</th>
                 <th className="py-3 px-4 text-left">Name</th>
                 <th className="py-3 px-4 text-left">Course</th>
                 <th className="py-3 px-4 text-center">Delete</th>
                 <th className="py-3 px-4 text-center">Edit</th>
               </tr>
             </thead>

             <tbody>
               {data.map((key, index)=>(
                 <tr 
                   key={index} 
                   className="border-b hover:bg-purple-50 transition duration-300"
                 >
                   <td className="py-3 px-4">{key.roll}</td>
                   <td className="py-3 px-4">{key.name}</td>
                   <td className="py-3 px-4">{key.course}</td>
                   
                   <td className="py-3 px-4 text-center">
                     <button 
                       onClick={()=>handleDelete(key.roll)}
                       className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg transition duration-300"
                     >
                       Delete
                     </button>
                   </td>

                   <td className="py-3 px-4 text-center">
                     <button 
                       className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg transition duration-300"
                     >
                       Edit
                     </button>
                   </td>

                 </tr>
               ))}
             </tbody>
           </table>
         </div>

       </div>
     </div>
  )
}

export default Update;

import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Display = () => {

  const [data, setData] = useState([]);

  async function loadData(){
      let api = "http://localhost:8000/display";
      let response = await axios.get(api);
      setData(response.data);
  }

  useEffect(()=>{
      loadData();
  },[]);

  return (
     <div className="min-h-screen from-blue-100 to-purple-100 flex items-center justify-center p-6">
       
       <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl p-6">
         
         <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Student Data
         </h1>

         <div className="overflow-x-auto">
           <table className="w-full border-collapse">
             <thead>
               <tr className="bg-blue-500 text-white">
                 <th className="py-3 px-4 text-left">Roll</th>
                 <th className="py-3 px-4 text-left">Name</th>
                 <th className="py-3 px-4 text-left">Course</th>
               </tr>
             </thead>

             <tbody>
               {data.map((key, index)=>(
                 <tr 
                   key={index} 
                   className="border-b hover:bg-blue-50 transition duration-300"
                 >
                   <td className="py-3 px-4">{key.roll}</td>
                   <td className="py-3 px-4">{key.name}</td>
                   <td className="py-3 px-4">{key.course}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>

       </div>
     </div>
  )
}

export default Display;

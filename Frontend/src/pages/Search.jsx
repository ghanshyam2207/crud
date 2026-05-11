import axios from 'axios';
import React from 'react'
import { useState } from 'react'

const Search = () => {

  const [roll,setRoll] = useState("");
  const [mydata, setMydata] = useState([]);

  async function handler(e){
   setRoll(e.target.value);

   console.log(roll)
   let api = `http://localhost:8000/search?roll=${roll}`;
   const response = await axios.get(api);
   console.log(response.data);
   setMydata(response.data);
  }

  const ans = mydata.map((key)=>(
      <div className="bg-gray-100 p-6 rounded-xl shadow-md mb-4 hover:shadow-lg transition">
        <h1 className="text-lg font-semibold text-blue-600">Student Roll : {key.roll}</h1>
        <h1 className="text-lg">Student Name : {key.name}</h1>
        <h1 className="text-lg">Student Course : {key.course}</h1>
      </div>
  ))

  return (
    <div className="min-h-screen  from-yellow-100 to-blue-100 flex items-center justify-center p-6">
      
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8">
         
        <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">
          Search Page
        </h1>

        <div className="flex gap-4 mb-6">
          <input 
            type='text' 
            placeholder='Enter Roll Number'
            value={roll} 
            onChange={(e)=>{setRoll(e.target.value)}}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          
          <button 
            onClick={handler}
            className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition duration-300"
          >
            Search
          </button>
        </div>

        <hr className="mb-6"/>

        {ans}

      </div>

    </div>
  )
}

export default Search;

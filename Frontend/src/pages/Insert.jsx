import React, { useState } from "react";
import axios from "axios";

const Insert = () => {
  const [data, setData] = useState({
    roll: "",
    name: "",
    course: "",
  });

  function handler(e) {
    console.log(e.target.value);
    let name = e.target.name;
    let value = e.target.value;

    setData((prev) => {
      return { ...prev, [name]: value };
    });
    console.log(data);
  }

  async function handle(e) {
    e.preventDefault();
    console.log(data);

    let api = "http://localhost:8000/insert";
    let response = await axios.post(api, data);
    alert("Data are submitted");
    console.log(response.data);
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gradient-to from-blue-100 to-blue-200 p-6">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Insert Student Data
        </h1>

        <form onSubmit={handle} className="space-y-5">
          
          <div>
            <label className="block text-gray-600 mb-1">Roll No</label>
            <input
              type="text"
              placeholder="Enter roll number"
              name="roll"
              value={data.roll}
              onChange={handler}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter name"
              name="name"
              value={data.name}
              onChange={handler}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Course</label>
            <input
              type="text"
              placeholder="Enter course"
              name="course"
              value={data.course}
              onChange={handler}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
          >
            Submit
          </button>

        </form>
      </div>
    </div>
  );
};

export default Insert;

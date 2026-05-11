import React from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          
          <h1 className="text-xl font-bold">Student App</h1>

          <div className="space-x-6">
            <Link className="hover:text-yellow-300 transition" to="home">Home</Link>
            <Link className="hover:text-yellow-300 transition" to="insert">Insert</Link>
            <Link className="hover:text-yellow-300 transition" to="display">Display</Link>
            <Link className="hover:text-yellow-300 transition" to="update">Update</Link>
            <Link className="hover:text-yellow-300 transition" to="search">Search</Link>
          </div>

        </div>
      </nav>

    
      <div className="max-w-6xl mx-auto p-6 min-h-[70vh]">
        <Outlet />
      </div>

  
      <footer className="bg-gray-800 text-white text-center p-4">
        www.aditya.com
      </footer>
    </>
  );
};

export default Layout;

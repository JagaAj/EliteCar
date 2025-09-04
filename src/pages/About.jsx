import React from "react";

const About = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="p-8 bg-blue-600 text-red-500 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-green-500">About</h1>
        <p className="mt-4 text-lg text-white">
          This is the about section of the page. You can add more details here.
        </p>
      </div>
    </div>
  );
};

export default About;

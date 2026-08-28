import React, { useState } from "react";

const AdminView = ({ members, createMember, deleteMember }) => {
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [position, setPosition] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !lastname || !position) return;

    createMember({ name, lastname, position });
    setName("");
    setLastname("");
    setPosition("");
  };

  return (
    <div className="max-w-5xl mx-auto p-4 text-left">
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Create User Here</h2>
        <form onSubmit={handleSubmit} className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md bg-white w-1/3 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md bg-white w-1/3 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md bg-white w-1/3 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2 rounded-md transition-colors"
          >
            Save
          </button>
        </form>
      </div>

      <table className="w-full bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
        <thead>
          <tr className="border-b border-gray-300 bg-gray-50">
            <th className="py-3 px-4 border-r border-gray-300 text-center font-bold">Name</th>
            <th className="py-3 px-4 border-r border-gray-300 text-center font-bold">Last Name</th>
            <th className="py-3 px-4 border-r border-gray-300 text-center font-bold">Position</th>
            <th className="py-3 px-4 text-center font-bold">Action</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id} className="border-b border-gray-300 last:border-b-0">
              <td className="py-3 px-4 border-r border-gray-300 text-center">{member.name}</td>
              <td className="py-3 px-4 border-r border-gray-300 text-center">{member.lastname}</td>
              <td className="py-3 px-4 border-r border-gray-300 text-center">{member.position}</td>
              <td className="py-3 px-4 text-center">
                <button
                  onClick={() => deleteMember && deleteMember(member.id)}
                  className="text-red-500 font-bold hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminView;
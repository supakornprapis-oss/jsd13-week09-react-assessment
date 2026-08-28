import { useEffect, useState } from "react";
import UserView from "./components/UserView";
import AdminView from "./components/AdminView";
const App = () => {
  const [members, setMembers] = useState([]);
  const [view, setView] = useState("home");

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch(
          "https://6a904f6cff2484963a5df376.mockapi.io/api/v1/members",
        );
        const data = await response.json();
        setMembers(data);
      } catch (error) {
        console.error("Error fetch data", error);
      }
    };
    fetchMembers();
  }, []);

  const createMember = async (newMember) => {
    try {
      const response = await fetch(
        "https://6a904f6cff2484963a5df376.mockapi.io/api/v1/members",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newMember),
        },
      );
      const data = await response.json();
      setMembers([...members, data]);
    } catch (error) {
      console.error("Error creating member", error);
    }
  };

  const deleteMember = async (id) => {
    try {
      const response = await fetch(
        `https://6a904f6cff2484963a5df376.mockapi.io/api/v1/members/${id}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        setMembers(members.filter((member) => member.id !== id));
      }
    } catch (error) {
      console.error("Error deleting member", error);
    }
  };

  console.log(members);

  console.log(members);
  return (
    <div className="min-h-screen bg-gray-200 p-6 text-center">

      <nav className="flex justify-end gap-6 text-lg font-bold p-4 border-b border-gray-300">
        <button onClick={() => setView("home")}>Home</button>
        <button onClick={() => setView("owner")}>Owner</button>
      </nav>

      {view !== "owner" && <h1>Generation Thailand</h1>}
      {view === "home" && <h1>React - Assessment</h1>}
      {view === "user" && <h1>Home - User Section</h1>}
      {view === "admin" && <h1>Home - Admin Section</h1>}

      {view !== "owner" && (
        <div className="flex justify-center gap-10 my-10">
          <button
            onClick={() => setView("user")}
            className="bg-white text-black font-bold px-6 py-4 rounded-md shadow-md hover:shadow-lg transition-shadow"
          >
            User Home Section
          </button>
          <button
            onClick={() => setView("admin")}
            className="bg-white text-black font-bold px-6 py-4 rounded-md shadow-md hover:shadow-lg transition-shadow"
          >
            Admin Home Section
          </button>
        </div>
      )}

      {view === "user" && <UserView members={members} />}
      {view === "admin" && (
        <AdminView
          members={members}
          createMember={createMember}
          deleteMember={deleteMember}
        />
      )}

      {view === "owner" && (
        <div className="flex flex-col items-center max-w-4xl mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold mb-8">39 Supakorn Inthanachitjui (ศุภกร) - JSD13</h1>

          <img
            src="https://media-cldnry.s-nbcnews.com/image/upload/t_fit-860w,f_avif,q_auto:eco,dpr_2/rockcms/2025-10/251027-lionel-messi-nightly-02-cs-d18258.jpg"
            alt="Lionel Messi"
            className="w-80 h-56 object-cover rounded-md shadow-md mb-6"
          />

          <h2 className="font-bold text-base mb-3">Short Biography:</h2>
          <p className="text-gray-900 leading-relaxed max-w-2xl text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat.
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
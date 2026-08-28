const UserView = ({ members }) => {
  return (
    <div className="max-w-4xl mx-auto my-8">
      <p className="text-left text-gray-400 text-sm mb-2">Table 1</p>

      <table className="w-full bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
        <thead>
          <tr className="border-b border-gray-300 bg-gray-50">
            <th className="py-3 px-4 border-r border-gray-300 text-center font-bold">Name</th>
            <th className="py-3 px-4 border-r border-gray-300 text-center font-bold">Last Name</th>
            <th className="py-3 px-4 text-center font-bold">Position</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id} className="border-b border-gray-300 last:border-b-0">
              <td className="py-3 px-4 border-r border-gray-300 text-center">{member.name}</td>
              <td className="py-3 px-4 border-r border-gray-300 text-center">{member.lastname}</td>
              <td className="py-3 px-4 text-center">{member.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserView;

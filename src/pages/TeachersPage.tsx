const TeachersPage = () => {
  return (
    <div>
      <h1 className="text-xl font-bold">Teacher Management</h1>
      <form action="" className="grid grid-cols-2 gap-3 mt-4 shadow-md p-6 rounded">
        <div className="flex flex-col">
          <label htmlFor="id" className="text-sm font-semibold">ID:</label>
          <input className="shadow-md p-2 rounded" placeholder="ex:- 1" type="text" id="id" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm font-semibold">Name:</label>
          <input className="shadow-md p-2 rounded" placeholder="ex:- John Doe" type="text" id="name" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm font-semibold">Email:</label>
          <input className="shadow-md p-2 rounded" placeholder="ex:- john.doe@example.com" type="email" id="email" />
        </div>
        <div className="flex flex-col" >
          <label htmlFor="city" className="text-sm font-semibold">City:</label>
          <input className="shadow-md p-2 rounded" placeholder="ex:- New York" type="text" id="city" />
        </div>
        <div>
            <button className="p-2 bg-gray-600 text-sm text-white rounded hover:bg-gray-700" type="submit">Add Teacher</button>
        </div>
      </form>
      <div className="mt-6">
        <table className="w-full">
            <thead>
                <tr className="bg-gray-200">
                    <th className="shadow px-4 py-2">ID</th>
                    <th className="shadow px-4 py-2">Name</th>
                    <th className="shadow px-4 py-2">Email</th>
                    <th className="shadow px-4 py-2">City</th>
                </tr>
            </thead>
            <tbody>
                <tr className="hover:bg-gray-100">
                    <td className="shadow px-4 py-2">1</td>
                    <td className="shadow px-4 py-2">John Doe</td>
                    <td className="shadow px-4 py-2">john.doe@example.com</td>
                    <td className="shadow px-4 py-2">New York</td>
                </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeachersPage;

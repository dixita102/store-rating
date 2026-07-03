import { useEffect, useState } from "react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const [search, setSearch] = useState("");
  const [storeSearch, setStoreSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

const [newStore, setNewStore] = useState({
  name: "",
  email: "",
  address: "",
  owner_id: ""
});

const [showUserModal, setShowUserModal] = useState(false);

const [newUser, setNewUser] = useState({
  name: "",
  email: "",
  password: "",
  address: "",
  role_id: 2,
});

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setDashboard(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStores = async () => {
    try {
      const res = await api.get("/admin/stores");
      setStores(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addStore = async () => {
  try {
    await api.post("/admin/store", newStore);

    alert("Store Added Successfully");

    setShowModal(false);

    setNewStore({
      name: "",
      email: "",
      address: "",
      owner_id: ""
    });

    fetchStores();
    fetchDashboard();

  } catch (error) {
    console.log(error);
    alert("Failed to add store");
  }
};

const addUser = async () => {
  try {
    await api.post("/admin/user", newUser);

    alert("User Added Successfully");

    setShowUserModal(false);

    setNewUser({
      name: "",
      email: "",
      password: "",
      address: "",
      role_id: 2,
    });

    fetchUsers();
    fetchDashboard();

  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Failed to add user");
  }
};

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(storeSearch.toLowerCase()) ||
      store.email.toLowerCase().includes(storeSearch.toLowerCase())
  );

  if (!dashboard) {
    return (
      <h2 className="text-center text-2xl font-semibold mt-20">
        Loading...
      </h2>
    );
  }

  return (
    <>
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-8">

        {/* Title */}
        <h1 className="text-5xl font-bold mb-8">
          Admin Dashboard
        </h1>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Users Card */}
          <div className="bg-white rounded-xl shadow p-6 h-40 flex justify-between items-center">

            <div>
              <h2 className="text-gray-500 text-lg">
                Total Users
              </h2>

              <p className="text-5xl font-bold text-blue-600 mt-4">
                {dashboard.totalUsers}
              </p>
            </div>

            <span className="text-6xl">
              👥
            </span>

          </div>

          {/* Stores Card */}
          <div className="bg-white rounded-xl shadow p-6 h-40 flex justify-between items-center">

            <div>
              <h2 className="text-gray-500 text-lg">
                Total Stores
              </h2>

              <p className="text-5xl font-bold text-green-600 mt-4">
                {dashboard.totalStores}
              </p>
            </div>

            <span className="text-6xl">
              🏪
            </span>

          </div>

          {/* Ratings Card */}
          <div className="bg-white rounded-xl shadow p-6 h-40 flex justify-between items-center">

            <div>
              <h2 className="text-gray-500 text-lg">
                Total Ratings
              </h2>

              <p className="text-5xl font-bold text-yellow-500 mt-4">
                {dashboard.totalRatings}
              </p>
            </div>

            <span className="text-6xl">
              ⭐
            </span>

          </div>

        </div>

        {/* Users */}
        <div className="mt-10 bg-white rounded-xl shadow p-6">

          <div className="flex justify-between items-center mb-6">

            <div className="flex items-center gap-3">
  <h2 className="text-3xl font-bold">
    Users
  </h2>

       <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>


  <button
    onClick={() => setShowUserModal(true)}
    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
  >
    + Add User
  </button>

</div>
       

          <table className="w-full">

            <thead>

              <tr className="bg-slate-100 uppercase text-gray-600 text-sm">

                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Address</th>
                <th className="p-4 text-left">Role</th>

              </tr>

            </thead>

            <tbody>

              {filteredUsers.map((user) => (

                <tr
                  key={user.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4">{user.name}</td>

                  <td className="p-4">{user.email}</td>

                  <td className="p-4">{user.address}</td>

                  <td className="p-4">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">

                      {user.role}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Stores */}
        <div className="mt-10 bg-white rounded-xl shadow p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-bold">
              Stores
            </h2>

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="Search Store..."
                value={storeSearch}
                onChange={(e) => setStoreSearch(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />

             <button
                onClick={() => setShowModal(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold transition"
                >
                    + Add Store
                </button>

            </div>

          </div>

          <table className="w-full">

            <thead>

              <tr className="bg-slate-100 uppercase text-gray-600 text-sm">

                <th className="p-4 text-left">Store</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Address</th>
                <th className="p-4 text-left">Owner</th>

              </tr>

            </thead>

            <tbody>

              {filteredStores.map((store) => (

                <tr
                  key={store.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4">{store.name}</td>

                  <td className="p-4">{store.email}</td>

                  <td className="p-4">{store.address}</td>

                  <td className="p-4">

                    {store.owner_name || "Not Assigned"}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


{/* Add Store Modal */}
{showModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

    <div className="bg-white p-8 rounded-xl shadow-xl w-[450px]">

      <h2 className="text-3xl font-bold mb-6">
        Add Store
      </h2>

      <input
        type="text"
        placeholder="Store Name"
        value={newStore.name}
        onChange={(e) =>
          setNewStore({ ...newStore, name: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-4"
      />

      <input
        type="email"
        placeholder="Store Email"
        value={newStore.email}
        onChange={(e) =>
          setNewStore({ ...newStore, email: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-4"
      />

      <input
        type="text"
        placeholder="Address"
        value={newStore.address}
        onChange={(e) =>
          setNewStore({ ...newStore, address: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-6"
      />

      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowModal(false)}
          className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg"
        >
          Cancel
        </button>

        <button
          onClick={addStore}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
        >
          Save Store
        </button>
      </div>

    </div>
    

  </div>
)}


</div>
</div>

{showUserModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

    <div className="bg-white p-8 rounded-xl shadow-xl w-[500px]">

      <h2 className="text-3xl font-bold mb-6">
        Add User
      </h2>

      <input
        type="text"
        placeholder="Name"
        value={newUser.name}
        onChange={(e) =>
          setNewUser({ ...newUser, name: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-4"
      />

      <input
        type="email"
        placeholder="Email"
        value={newUser.email}
        onChange={(e) =>
          setNewUser({ ...newUser, email: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-4"
      />

      <input
        type="password"
        placeholder="Password"
        value={newUser.password}
        onChange={(e) =>
          setNewUser({ ...newUser, password: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-4"
      />

      <input
        type="text"
        placeholder="Address"
        value={newUser.address}
        onChange={(e) =>
          setNewUser({ ...newUser, address: e.target.value })
        }
        className="w-full border rounded-lg p-3 mb-4"
      />

      <select
        value={newUser.role_id}
        onChange={(e) =>
          setNewUser({
            ...newUser,
            role_id: Number(e.target.value),
          })
        }
        className="w-full border rounded-lg p-3 mb-6"
      >
        <option value={1}>Admin</option>
        <option value={2}>User</option>
        <option value={3}>Store Owner</option>
      </select>

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setShowUserModal(false)}
          className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg"
        >
          Cancel
        </button>

        <button
          onClick={addUser}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          Add User
        </button>

      </div>

    </div>

  </div>
)}
</>


);
}



export default AdminDashboard;

const Dashboard = ({ user, onLogout }) => {
  if (!user) {
    return null;
  }

  return (
    <div className="p-6 max-w-md mx-auto mt-12 border-2 rounded-2xl shadow-md space-y-3">
      <h1 className="text-2xl font-bold text-green-800">
        Welcome, {user.name}!
      </h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Date of Birth:</strong> {user.dob}</p>

      <button
        onClick={onLogout}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded-xl"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;

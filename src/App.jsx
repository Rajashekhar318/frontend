import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Herosection from "./component/Herosection";
import ProtectedRoute from "./component/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import { clearAuth, getStoredUser, saveAuth } from "./services/api";

function App() {
  const [user, setUser] = useState(() => getStoredUser());
  const navigate = useNavigate();

  const handleRegister = (registeredUser, token) => {
    saveAuth(registeredUser, token);
    setUser(registeredUser);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    navigate("/");
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Herosection onRegister={handleRegister} />
          )
        }
      />
      <Route element={<ProtectedRoute user={user} />}>
        <Route
          path="/dashboard"
          element={<Dashboard user={user} onLogout={handleLogout} />}
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
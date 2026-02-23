import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession, logout } from "../services/authService";

export default function Dashboard() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    getSession()
      .then((res) => {
        if (!mounted) return;
        if (!res.data) {
          navigate("/login");
          return;
        }
        setSession(res.data);
      })
      .catch(() => {
        navigate("/login");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      setError(err?.response?.data?.message || "Logout failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Dashboard</h2>
      {session?.user ? (
        <p>Signed in as {session.user.email}</p>
      ) : (
        <p>No active session</p>
      )}
      {error && <p className="error">{error}</p>}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

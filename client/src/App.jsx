import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("Connecting...");
  const [error, setError] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/health");
        setMessage(response.data.message);
      } catch (err) {
        setError("Backend connection failed!");
        console.error(err);
      }
    };

    checkBackend();
  }, []);

  return (
    <main>
      <h1>AutoResQ</h1>
      <p>Emergency Vehicle Assistance Platform</p>

      <h3>Backend Status</h3>

      {error ? (
        <p>{error}</p>
      ) : (
        <p>{message}</p>
      )}
    </main>
  );
}

export default App;

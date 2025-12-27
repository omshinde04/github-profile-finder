import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import Loader from "./components/Loader";
import ErrorCard from "./components/ErrorCard";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchGitHubUser = async (username) => {
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("GitHub user not found");

      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <SearchBar onSearch={fetchGitHubUser} />

      {loading && <Loader />}

      {error && !loading && <ErrorCard message={error} />}

      {user && !loading && <ProfileCard user={user} />}

      <Footer />
    </>
  );
}

export default App;

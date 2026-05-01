import { useState } from "react";
import FlyDreamAirLogin from "./FlyDreamAirLogin";
import HomePage from "./HomePage";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState("");

  const handleLoginSuccess = (username) => {
    setUser(username);
    setPage("home");
  };

  const handleSignOut = () => {
    setUser("");
    setPage("login");
  };

  if (page === "home") {
    return <HomePage user={user} onSignOut={handleSignOut} />;
  }

  return <FlyDreamAirLogin onLoginSuccess={handleLoginSuccess} />;
}

export default App;

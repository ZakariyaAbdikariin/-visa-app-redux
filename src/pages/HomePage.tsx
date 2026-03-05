// src/pages/HomePage.tsx
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const startApplication = () => {
    navigate("/visa-form");
  };

  return (
    <div className="container">
      <h1>Welcome to Online Visa Application</h1>
      <button onClick={startApplication}>Start Application</button>
    </div>
  );
}

// src/pages/SuccessPage.tsx
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { useNavigate } from "react-router-dom";
import { resetApplication } from "../features/visa/visaSlice";

export default function SuccessPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleNewApplication = () => {
    dispatch(resetApplication());
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Application Submitted Successfully!</h1>
      <p>Thank you for submitting your visa application.</p>
      <button onClick={handleNewApplication}>Start New Application</button>
    </div>
  );
}

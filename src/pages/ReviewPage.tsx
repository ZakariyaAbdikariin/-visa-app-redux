// src/pages/ReviewPage.tsx
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { submitApplication } from "../features/visa/visaSlice";
import { useNavigate } from "react-router-dom";

export default function ReviewPage() {
  const visa = useSelector((state: RootState) => state.visa);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleSubmit = () => {
    dispatch(submitApplication());
    navigate("/success");
  };

  return (
    <div className="container">
      <h2>Review Your Application</h2>

      <h3>Personal Info</h3>
      <p>First Name: {visa.personalInfo.firstName}</p>
      <p>Last Name: {visa.personalInfo.lastName}</p>
      <p>Nationality: {visa.personalInfo.nationality}</p>

      <h3>Passport Info</h3>
      <p>Passport Number: {visa.passportInfo.passportNumber}</p>
      <p>Expiry Date: {visa.passportInfo.expiryDate}</p>

      <button onClick={() => navigate("/visa-form")}>Edit</button>
      <button onClick={handleSubmit}>Submit Application</button>
    </div>
  );
}

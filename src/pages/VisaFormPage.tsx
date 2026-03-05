// src/pages/VisaFormPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { savePersonalInfo, savePassportInfo } from "../features/visa/visaSlice";
import type { AppDispatch } from "../app/store";

export default function VisaFormPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    lastName: "",
    nationality: "",
  });

  const [passportInfo, setPassportInfo] = useState({
    passportNumber: "",
    expiryDate: "",
  });

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonalInfo({ ...personalInfo, [e.target.name]: e.target.value });
  };

  const handlePassportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassportInfo({ ...passportInfo, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmitStep1 = () => {
    dispatch(savePersonalInfo(personalInfo));
    nextStep();
  };

  const handleSubmitStep2 = () => {
    dispatch(savePassportInfo(passportInfo));
    navigate("/review");
  };

  return (
    <div className="container">
      {step === 1 && (
        <>
          <h2>Step 1: Personal Information</h2>
          <input
            name="firstName"
            placeholder="First Name"
            value={personalInfo.firstName}
            onChange={handlePersonalChange}
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={personalInfo.lastName}
            onChange={handlePersonalChange}
          />
          <input
            name="nationality"
            placeholder="Nationality"
            value={personalInfo.nationality}
            onChange={handlePersonalChange}
          />
          <button onClick={handleSubmitStep1}>Next</button>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Step 2: Passport Information</h2>
          <input
            name="passportNumber"
            placeholder="Passport Number"
            value={passportInfo.passportNumber}
            onChange={handlePassportChange}
          />
          <input
            name="expiryDate"
            type="date"
            value={passportInfo.expiryDate}
            onChange={handlePassportChange}
          />
          <button onClick={prevStep}>Back</button>
          <button onClick={handleSubmitStep2}>Next</button>
        </>
      )}
    </div>
  );
}

// src/features/visa/visaSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  nationality: string;
}

export interface PassportInfo {
  passportNumber: string;
  expiryDate: string;
}

export interface VisaState {
  personalInfo: PersonalInfo;
  passportInfo: PassportInfo;
  submitted: boolean;
}

const initialState: VisaState = {
  personalInfo: { firstName: "", lastName: "Abdikariin", nationality: "" },
  passportInfo: { passportNumber: "", expiryDate: "" },
  submitted: false,
};

const visaSlice = createSlice({
  name: "visa",
  initialState,
  reducers: {
    savePersonalInfo: (state, action: PayloadAction<PersonalInfo>) => {
      state.personalInfo = action.payload;
    },
    savePassportInfo: (state, action: PayloadAction<PassportInfo>) => {
      state.passportInfo = action.payload;
    },
    submitApplication: (state) => {
      state.submitted = true;
    },
    resetApplication: (state) => {
      state.personalInfo = { firstName: "", lastName: "", nationality: "" };
      state.passportInfo = { passportNumber: "", expiryDate: "" };
      state.submitted = false;
    },
  },
});

export const {
  savePersonalInfo,
  savePassportInfo,
  submitApplication,
  resetApplication,
} = visaSlice.actions;

export default visaSlice.reducer;

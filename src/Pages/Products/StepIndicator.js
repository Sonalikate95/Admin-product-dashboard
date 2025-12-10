import React from "react";
import { Stepper, Step, StepLabel } from "@mui/material";

const steps = ["General", "Benefits", "Properties", "FAQ", "Overview"];

export default function StepIndicator({ step }) {
  return (
    <Stepper activeStep={step} alternativeLabel>
      {steps.map((label) => (
        <Step key={label}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}

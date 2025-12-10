import React from "react";
import "./styles/ProgressBar";

const ProgressBar = ({ step }) => {
  return (
    <div className="circle-wrapper">
      <div className={`circle ${step >= 1 ? "active" : ""}`}>1</div>
      <div className={`circle ${step >= 2 ? "active" : ""}`}>2</div>
    </div>
  );
};

export default ProgressBar;



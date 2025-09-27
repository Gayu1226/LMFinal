import React from "react";

const CardHeader = ({ children, className = "" }) => {
  return <div className={`mb-4 text-center ${className}`}>{children}</div>;
};

export default CardHeader;

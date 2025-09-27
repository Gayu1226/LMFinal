import React from "react";

const CardContent = ({ children, className = "" }) => {
  return <div className={`p-4 space-y-3 ${className}`}>{children}</div>;
};

export default CardContent;

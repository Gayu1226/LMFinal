import React from "react";

const CardTitle = ({ children, className = "" }) => {
  return (
    <h2 className={`text-xl font-semibold text-gray-800 ${className}`}>
      {children}
    </h2>
  );
};

export default CardTitle;

import React from "react";

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div
      style={{
        color: "var(--mui-palette-error-main, #d32f2f)",
        textAlign: "center",
        marginTop: 20,
      }}
    >
      ⚠️ {message}
    </div>
  );
};

export default ErrorMessage;

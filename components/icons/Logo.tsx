import React from "react";

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <img
      src="/logo.svg"
      alt="Mikrotek Logo"
      className={className}
      aria-label="Mikrotek Logo"
    />
  );
};

export default Logo;

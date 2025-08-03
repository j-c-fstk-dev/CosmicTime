"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CosmicButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "plasma";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export default function CosmicButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false
}: CosmicButtonProps) {
  const baseClasses =
  "cosmic-button font-space font-bold rounded-lg relative overflow-hidden transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary: "text-electric-blue hover:text-nasa-white",
    secondary: "text-titanium-silver hover:text-electric-blue",
    plasma:
    "text-plasma-purple hover:text-nasa-white border-plasma-purple hover:border-plasma-purple"
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      data-oid="-h5za2b">

      <span className="relative z-10" data-oid="7e4jbot">
        {children}
      </span>
    </motion.button>);

}
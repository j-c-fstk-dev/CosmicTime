"use client";

import { motion } from "framer-motion";
import { InputHTMLAttributes, forwardRef } from "react";

interface CosmicInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const CosmicInput = forwardRef<HTMLInputElement, CosmicInputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <motion.div
        className="space-y-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        data-oid="rtv4yyx">

        {label &&
        <label
          className="block text-sm font-space text-titanium-silver"
          data-oid="yt34m40">

            {label}
          </label>
        }
        <input
          ref={ref}
          className={`cosmic-input w-full px-4 py-3 rounded-lg text-nasa-white placeholder-titanium-silver focus:outline-none font-inter ${className}`}
          {...props}
          data-oid="1ko05g1" />


        {error &&
        <motion.p
          className="text-warning-orange text-sm font-space"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          data-oid="hvjkknt">

            {error}
          </motion.p>
        }
      </motion.div>);

  }
);

CosmicInput.displayName = "CosmicInput";

export default CosmicInput;
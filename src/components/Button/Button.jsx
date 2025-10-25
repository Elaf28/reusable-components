import React from "react";
import "./Button.css";

export default function Button({
    children,
    variant = "primary",
    size = "md", 
    disabled = false,
    icon,
    onClick,
    })  {
    return (
        <button
        className={`btn btn-${variant} btn-${size}`}
        disabled={disabled}
        onClick={onClick}
        >
        {icon && <span className="btn-icon">{icon}</span>}
        {children}
        </button>
    );
};
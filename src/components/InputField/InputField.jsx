import React from "react";
import "./InputField.css";

export default function InputField ({
    label,
    type = "text",
    name,
    value,
    onChange,
    placeholder,
    required,
    error,
    success,
    disabled,
    }) {
    return (
        <div className="input-group">
        {label && (
            <label htmlFor={name}>
            {label} {required && <span className="required">*</span>}
            </label>
        )}
        <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`input-field ${error ? "error" : ""} ${
            success ? "success" : ""
            }`}
        />
        {error && <small className="error-text">{error}</small>}
        </div>
    );
};

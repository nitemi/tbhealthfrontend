import React from 'react'

const Button = ({ cta, text, onClick, disabled, className, type = "submit" }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`bg-brandGreen text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed ${className || ''}`}>
            {text || cta}
        </button>
    )
}

export default Button

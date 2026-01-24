import React from 'react'

const Button = ({ cta }) => {
    return (
        <button className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            {cta}
        </button>
    )
}

export default Button

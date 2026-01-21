import React from 'react'

const InputField = ({ label, type, placeholder, icon, ...props }) => (
    <div className="flex flex-col gap-1.5 mb-4">
        <label className="text-black font-semibold text-sm">{label}</label>
        <div className="relative">
            {icon && (
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    {icon}
                </div>
            )}
            <input
                type={type}
                placeholder={placeholder}
                className={`w-full bg-white border border-gray-200 rounded-lg py-3 ${icon ? 'pl-10' : 'pl-3'} pr-3 focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen text-sm placeholder-gray-400`}
                {...props}
            />
        </div>
    </div>
)

export default InputField

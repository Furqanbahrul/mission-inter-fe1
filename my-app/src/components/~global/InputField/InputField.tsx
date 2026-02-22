import React from "react";


interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    showIcon?: string;
    containerClassName?: string;
}

export const InputField = ({ label, showIcon, containerClassName = '', ...props }: InputProps) => {
    return (
        <div className={`flex flex-col gap-3 lg:gap-4 relative w-full ${containerClassName}`}>
            <label className="font-dmsans text-sm lg:text-[15px] text-text-secondary leading-[140%] tracking-[0.2px]">
                {label} <span className="text-accent">*</span>
            </label>
            <div className="relative">
                <input
                    {...props}
                    className="w-full h-12 border border-border-custom rounded-md px-2 lg:px-2.5 py-2 lg:py-1 outline-none focus:border-primary transition-all font-poppins"
                />
                {showIcon && (
                    <img
                        src={showIcon}
                        alt="toggle visibility"
                        className="absolute top-1/2 -translate-y-1/2 right-3 lg:right-11.75 w-6 h-6 cursor-pointer"
                    />
                )}
            </div>
        </div>
    );
};

export default InputField;
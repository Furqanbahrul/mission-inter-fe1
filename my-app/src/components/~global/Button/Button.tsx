import React from "react";



interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "google";
    icon?: string;
}

export const Button = ({ children, variant = "primary", icon, ...props }: ButtonProps) => {
    const baseStyles = "w-[280px] lg:w-[518px] h-[34px] lg:h-[42px] rounded-[10px] font-bold text-sm lg:text-base font-dmsans transition-all flex items-center justify-center gap-2 border-[0.5px] border-border-custom";

    const variants = {
        primary: "bg-primary text-white border-transparent",
        secondary: "bg-primary-200 text-primary border-transparent",
        google: "bg-white text-text-primary hover:bg-gray-50",
    };

    return (
        <button className={`${baseStyles} ${variants[variant]}`} {...props}>
            {icon && <img src={icon} alt="icon" className="w-5 h-5" />}
            {children}
        </button>
    );
};

export default Button;

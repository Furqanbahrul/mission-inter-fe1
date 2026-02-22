import React from "react";
import Logo from "../components/~global/Logo/Logo";

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    subtitle: string;
}

const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
    return (
        <div className="min-h-screen bg-white lg:bg-[#f8f9fa]">

            <header className="h-[74px] lg:h-[80px] flex justify-between items-center bg-white px-6 lg:px-30 border-border-custom shadow-[0px_0px_1px_0px_rgba(62,67,74,0.31),4px_8px_12px_0px_rgba(62,67,74,0.15)]">
                <div className="flex justify-center items-center w-[152px] lg:w-[238px]">
                    <Logo />
                </div>

            </header>


            <main className="flex flex-col justify-center items-center py-7 lg:py-16 bg-amber-50 px-5 gap-6 lg:gap-9 min-h-[calc(100vh-74px)] lg:min-h-[calc(100vh-80px)]">
                <div className="card-container w-[320px] lg:w-[590px] min-h-[420px] lg:min-h-[560px] bg-white p-5 rounded-sm border border-border-custom flex flex-col gap-5">


                    <div className="flex flex-col items-center justify-center gap-2.5 text-center">
                        <h3 className="font-poppins font-semibold text-2xl lg:text-[32px] text-text-primary leading-[110%]">
                            {title}
                        </h3>
                        <p className="font-dmsans text-sm lg:text-base text-text-secondary leading-[140%] tracking-[0.2px]">
                            {subtitle}
                        </p>
                    </div>

                    {children}
                </div>
            </main>
        </div>
    );
};

export default AuthLayout;
import { Button } from "../~global/Button/Button";
import { InputField } from "../~global/InputField/InputField";

import eyeOff from "../../assets/images/eye-off-icon.png";
import googleIcon from "../../assets/images/google-icon.png";

export const LoginForm = () => {
    return (
        <form className="flex flex-col gap-5 lg:gap-6">

            <div className="flex flex-col gap-6">
                <InputField
                    label="E-mail"
                    type="email"
                    placeholder="babymonster@gmail.com"
                />

                <div className="flex flex-col gap-3">
                    <InputField
                        label="Kata sandi"
                        type="password"
                        placeholder="Kata sandi"
                        showIcon={eyeOff}
                    />
                    <a href="#" className="text-right text-sm lg:text-base text-text-secondary font-medium">
                        Lupa Password?
                    </a>
                </div>
            </div>


            <div className="flex flex-col gap-4 items-center">
                <Button variant="primary" type="submit">Masuk</Button>
                <Button variant="secondary" type="button">Daftar</Button>
            </div>


            <div className="relative flex py-2 items-center w-full">
                <div className="flex-grow border-t border-black"></div>
                <span className="flex-shrink mx-4 text-text-secondary text-sm">atau</span>
                <div className="flex-grow border-t border-black"></div>
            </div>

            <Button variant="google" icon={googleIcon}>
                Masuk dengan Google
            </Button>
        </form>
    );
};
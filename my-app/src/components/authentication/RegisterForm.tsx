
import { InputField } from "../~global/InputField/InputField";
import { Button } from "../~global/Button/Button";

import eyeOff from "../../assets/images/eye-off-icon.png";
import googleIcon from "../../assets/images/google-icon.png";
import indonesiaFlag from "../../assets/images/Indonesia-icon.png";

export const RegisterForm = () => {
    return (
        <form className="flex flex-col gap-5 lg:gap-6">
            <div className="flex flex-col gap-6 w-full">
                <InputField label="Nama Lengkap" name="fullName" placeholder="Nama Lengkap" />
                <InputField label="E-mail" type="email" name="email" placeholder="babymonster@gmail.com" />

                <div className="flex flex-col gap-3 w-full">
                    <label className="font-dmsans text-sm lg:text-[15px] text-text-secondary">Jenis kelamin <span className="text-accent">*</span></label>
                    <select className="h-12 border border-border-custom rounded-md px-2 lg:px-2.5 py-2 outline-none focus:border-primary w-full" name="gender">
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                    </select>
                </div>

                <div className="flex flex-col gap-3 w-full">
                    <label className="font-dmsans text-sm lg:text-[15px] text-text-secondary">No.Hp <span className="text-accent">*</span></label>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 border border-border-custom rounded-md px-3 h-12">
                            <img src={indonesiaFlag} alt="flag" className="w-5 h-5" />
                            <select className="outline-none bg-transparent" name="countryCode">
                                <option value="+62">+62</option>
                                <option value="+93">+93</option>
                                <option value="+358">+358</option>
                                <option value="+355">+355</option>
                            </select>
                        </div>

                        <input className="h-12 border border-border-custom rounded-md px-2 lg:px-2.5 py-2 outline-none flex-1" name="phone" placeholder="" />
                    </div>
                </div>

                <InputField label="Kata sandi" type="password" name="password" placeholder="Kata sandi" showIcon={eyeOff} />

                <div className="flex flex-col gap-2 w-full">
                    <InputField label="Konfirmasi Kata Sandi" type="password" name="confirmPassword" placeholder="Kata sandi" showIcon={eyeOff} />
                    <div className="flex justify-end">
                        <a href="#" className="text-right text-sm lg:text-base text-text-secondary font-medium">Lupa Password?</a>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-4 items-center w-full">
                <Button variant="primary" type="submit">Daftar</Button>
                <Button variant="secondary" type="button">Masuk</Button>
            </div>

            <div className="relative flex py-2 items-center w-full">
                <div className="flex-grow border-t border-black"></div>
                <span className="flex-shrink mx-4 text-text-secondary text-sm">atau</span>
                <div className="flex-grow border-t border-black"></div>
            </div>

            <Button variant="google" icon={googleIcon}>Daftar dengan Google</Button>
        </form>
    );
};

export default RegisterForm;

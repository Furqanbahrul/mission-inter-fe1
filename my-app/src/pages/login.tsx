import AuthLayout from "../layout/AuthLayout";
import { LoginForm } from "../components/authentication/LoginForm";

const Login = () => {
    return (
        <AuthLayout title="Masuk ke Akun" subtitle="Yuk, Lanjutin belajarmu di vidiobelajar">
            <LoginForm />
        </AuthLayout>
    );
};

export default Login;

import AuthLayout from "../layout/AuthLayout";
import RegisterForm from "../components/authentication/RegisterForm";

const RegisterPages = () => {
	return (
		<AuthLayout title="Pendaftaran Akun" subtitle="Yuk, lanjutkan belajarmu di vidiobelajar">
			<RegisterForm />
		</AuthLayout>
	);
};

export default RegisterPages;

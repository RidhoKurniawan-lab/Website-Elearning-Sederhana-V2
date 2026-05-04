import GuestLayouts from "@/Layouts/GuestLayout";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import ButtonSubmit from "@/Components/ButtonSubmit";
import { Head, useForm , usePage} from "@inertiajs/react";

const Login = () => {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login');

    }
    
    return (
        <>
            <Head title="Login" />

            {/*Alert demo */}
            {(errors.auth || errors.email || errors.password) &&
                <div className="p-3 mb-6 border border-red-200 bg-red-50 rounded-xl">
                    <p className="text-xs text-center text-red-700">
                        {errors.auth || errors.email || errors.password}
                    </p>
                </div>}

            <form onSubmit={submit} className="space-y-5">

                {/* Email Field  */}
                <div>
                    <InputLabel>Alamat Email</InputLabel>
                    <TextInput
                        type="email"
                        name="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        path="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                        placeholder="Cth: alamatgmail123@gmail.com"
                        className="py-3"
                    />
                </div>

                {/* Password Field */}
                <div>
                    <InputLabel>Password</InputLabel>
                    <TextInput
                        type="password"
                        name="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        path="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        placeholder="Masukkan kata sandi"
                        className="py-3"
                    />
                </div>

                <ButtonSubmit type="submit">
                    Masuk ke Dashboard
                </ButtonSubmit>

            </form>

        </>
    )
}

Login.layout = (page) => <GuestLayouts children={page} />;

export default Login;

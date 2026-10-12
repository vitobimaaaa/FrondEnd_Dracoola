import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputError from '@/components/UI/InputError';
import InputLabel from '@/components/UI/InputLabel';
import PrimaryButton from '@/components/UI/PrimaryButton';
import TextInput from '@/components/UI/TextInput';
import GuestLayout from '@/layouts/GuestLayout';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Register - Dracoola Multimedia';
    }, []);

    const submit = (e) => {
        e.preventDefault();
        setProcessing(true);
        setError('');

        if (password !== passwordConfirmation) {
            setError('Konfirmasi password tidak cocok');
            setProcessing(false);
            return;
        }

        setTimeout(() => {
            setProcessing(false);
            navigate('/login');
        }, 600);
    };

    return (
        <GuestLayout header="Daftar Akun" description="Buat akun baru Anda di Dracoola Multimedia">
            {error && <div className="status-message mb-4 text-red-500 text-sm">{error}</div>}

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="name" value="Nama Lengkap" />
                    <TextInput
                        id="name"
                        name="name"
                        value={name}
                        className="mt-1 block w-full"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={password}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password_confirmation" value="Konfirmasi Password" />
                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={passwordConfirmation}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        required
                    />
                </div>

                <div className="mt-6 flex flex-col gap-3">
                    <PrimaryButton className="w-full justify-center auth-btn-primary" disabled={processing}>
                        {processing ? 'Memproses…' : 'Daftar'}
                    </PrimaryButton>

                    <div className="text-center mt-2">
                        <span className="text-sm text-gray-400">Sudah punya akun? </span>
                        <Link to="/login" className="auth-link font-medium text-gold hover:underline">
                            Masuk di sini
                        </Link>
                    </div>
                </div>
            </form>
        </GuestLayout>
    );
}

import { useState } from 'react';
import toast from 'react-hot-toast';

import { useLogin } from './useLogin';
import Button from '../../ui/Button';
import Form from '../../ui/Form';
import Input from '../../ui/Input';
import FormRowVertical from '../../ui/FormRowVertical';
import SpinnerMini from '../../ui/SpinnerMini';

export default function LoginForm() {
    const [email, setEmail] = useState('ahmad@gmail.com');
    const [password, setPassword] = useState('12345678');

    const { login, isPending } = useLogin();

    async function handleSubmit(e) {
        e.preventDefault();

        if (!email || !password) return;

        toast.promise(login({ email, password }), {
            loading: 'Please wait...',
            success: user => `Welcome ${user.email}!`,
            error() {
                setEmail('');
                setPassword('');

                return 'Incorrect credentials!';
            },
        });
    }

    return (
        <Form onSubmit={handleSubmit}>
            <FormRowVertical label="Email address">
                <Input
                    type="email"
                    id="email"
                    autoComplete="username"
                    value={email}
                    disabled={isPending}
                    onChange={e => setEmail(e.target.value)}
                />
            </FormRowVertical>

            <FormRowVertical label="Password">
                <Input
                    type="password"
                    id="password"
                    autoComplete="current-password"
                    value={password}
                    disabled={isPending}
                    onChange={e => setPassword(e.target.value)}
                />
            </FormRowVertical>

            <FormRowVertical>
                <Button size="large" disabled={isPending}>
                    {isPending ? <SpinnerMini /> : 'Login'}
                </Button>
            </FormRowVertical>
        </Form>
    );
}

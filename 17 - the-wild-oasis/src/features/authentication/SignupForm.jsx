import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

import Button from '../../ui/Button';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import { useSignup } from './useSignup';

export default function SignupForm() {
    const { register, handleSubmit, formState, getValues, reset } = useForm();
    const { errors } = formState;

    const { signup, isPending } = useSignup();

    function onSubmit({ email, password, fullName }) {
        toast.promise(signup({ email, password, fullName }), {
            loading: 'User creating...',
            success() {
                reset();

                return 'User created!';
            },
        });
    }

    function onError() {
        toast.error('Form validation has errors!');
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
            <FormRow label="Full name" error={errors?.fullName}>
                <Input
                    type="text"
                    id="fullName"
                    disabled={isPending}
                    {...register('fullName', { required: 'This field is required!' })}
                />
            </FormRow>

            <FormRow label="Email address" error={errors?.email}>
                <Input
                    type="email"
                    id="email"
                    disabled={isPending}
                    {...register('email', {
                        required: 'This field is required!',
                        pattern: { value: /\S+@\S+\.\S+/, message: 'Email is not valid!' },
                    })}
                />
            </FormRow>

            <FormRow label="Password (min 8 characters)" error={errors?.password}>
                <Input
                    type="password"
                    id="password"
                    disabled={isPending}
                    {...register('password', {
                        required: 'This field is required!',
                        minLength: { value: 8, message: 'Password must at least 8 characters!' },
                    })}
                />
            </FormRow>

            <FormRow label="Repeat password" error={errors?.passwordConfirm}>
                <Input
                    type="password"
                    id="passwordConfirm"
                    disabled={isPending}
                    {...register('passwordConfirm', {
                        required: 'This field is required!',
                        validate: value => value === getValues().password || 'The password does not match!',
                    })}
                />
            </FormRow>

            <FormRow>
                <Button variation="secondary" type="reset" disabled={isPending} onClick={reset}>
                    Cancel
                </Button>

                <Button disabled={isPending}>Create new user</Button>
            </FormRow>
        </Form>
    );
}

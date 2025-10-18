import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { createCabin } from '../../services/apiCabins';
import Input from '../../ui/Input';
import Form from '../../ui/Form';
import Button from '../../ui/Button';
import FileInput from '../../ui/FileInput';
import Textarea from '../../ui/Textarea';
import FormRow from '../../ui/FormRow';

export default function CreateCabinForm({ setShowForm }) {
    const { register, handleSubmit, reset, getValues, formState } = useForm();
    const { errors } = formState;

    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: createCabin,
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['cabins'] });

            toast.success('Cabin created!');
            setShowForm(false);
        },
        onError(err) {
            toast.error(err.message);
        },
    });

    function onSubmit(data) {
        mutate({ ...data, image: data.image[0] });
    }

    function onError(errors) {
        toast.error('Form validation has errors!');
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
            <FormRow label="Cabin Name" error={errors?.name}>
                <Input
                    type="text"
                    id="name"
                    {...register('name', { required: 'This field is required' })}
                    disabled={isPending}
                />
            </FormRow>

            <FormRow label="Maximum capacity" error={errors?.max_capacity}>
                <Input
                    type="number"
                    id="max_capacity"
                    {...register('max_capacity', {
                        required: 'This field is required',
                        min: { value: 1, message: 'Capacity should bt at least 1' },
                    })}
                    disabled={isPending}
                />
            </FormRow>

            <FormRow label="Regular price" error={errors?.regular_price}>
                <Input
                    type="number"
                    id="regular_price"
                    {...register('regular_price', {
                        required: 'This field is required',
                    })}
                    disabled={isPending}
                />
            </FormRow>

            <FormRow label="Discount" error={errors?.discount}>
                <Input
                    type="number"
                    id="discount"
                    {...register('discount', {
                        required: 'This field is required',
                        validate: value =>
                            +value <= +getValues().regular_price ||
                            'Discount should be less that regular price',
                    })}
                    defaultValue={0}
                    disabled={isPending}
                />
            </FormRow>

            <FormRow label="Description for website" error={errors?.description}>
                <Textarea
                    type="number"
                    id="description"
                    {...register('description', { required: 'This field is required' })}
                    defaultValue=""
                    disabled={isPending}
                />
            </FormRow>

            <FormRow label="Cabin photo">
                <FileInput
                    id="image"
                    accept="image/*"
                    {...register('image', { required: 'This field is required' })}
                    disabled={isPending}
                />
            </FormRow>

            <FormRow>
                <Button variation="secondary" type="reset" disabled={isPending}>
                    Cancel
                </Button>

                <Button disabled={isPending}>Add cabin</Button>
            </FormRow>
        </Form>
    );
}

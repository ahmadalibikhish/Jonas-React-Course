import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import Input from '../../ui/Input';
import Form from '../../ui/Form';
import Button from '../../ui/Button';
import FileInput from '../../ui/FileInput';
import Textarea from '../../ui/Textarea';
import FormRow from '../../ui/FormRow';
import { useUpsertCabin } from './useUpsertCabin';
import { toaster } from '../../utils/helpers';

export default function CreateCabinForm({ cabinToEdit = {}, onCloseModal }) {
    const { id: editId, ...editValues } = cabinToEdit;
    const isEdit = Boolean(editId);

    const { register, handleSubmit, reset, getValues, formState } = useForm({
        defaultValues: isEdit ? editValues : {},
    });

    const { upsert, isUpserting } = useUpsertCabin();

    const { errors } = formState;

    function onSubmit(data) {
        const image = typeof data.image === 'string' ? data.image : data.image[0];

        toaster(
            upsert(
                { data: { ...data, image }, id: editId },
                {
                    onSuccess() {
                        onCloseModal?.();
                    },
                }
            ),
            {
                loading: 'Applying changes...',
                success: `Cabin ${editId ? 'edited' : 'created'}`,
            }
        );
    }

    function onError(errors) {
        toast.error('Form validation has errors!');
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit, onError)} type={onCloseModal ? 'modal' : 'regular'}>
            <FormRow label="Cabin Name" error={errors?.name}>
                <Input
                    type="text"
                    id="name"
                    {...register('name', { required: 'This field is required' })}
                    disabled={isUpserting}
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
                    disabled={isUpserting}
                />
            </FormRow>

            <FormRow label="Regular price" error={errors?.regular_price}>
                <Input
                    type="number"
                    id="regular_price"
                    {...register('regular_price', {
                        required: 'This field is required',
                    })}
                    disabled={isUpserting}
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
                    disabled={isUpserting}
                />
            </FormRow>

            <FormRow label="Description for website" error={errors?.description}>
                <Textarea
                    type="number"
                    id="description"
                    {...register('description', { required: 'This field is required' })}
                    defaultValue=""
                    disabled={isUpserting}
                />
            </FormRow>

            <FormRow label="Cabin photo">
                <FileInput
                    id="image"
                    accept="image/*"
                    {...register('image', { required: isEdit ? false : 'This field is required' })}
                    disabled={isUpserting}
                />
            </FormRow>

            <FormRow>
                <Button
                    variation="secondary"
                    type="reset"
                    disabled={isUpserting}
                    onClick={() => onCloseModal?.()}
                >
                    Cancel
                </Button>

                <Button disabled={isUpserting}>{isEdit ? 'Edit' : 'Create'} cabin</Button>
            </FormRow>
        </Form>
    );
}

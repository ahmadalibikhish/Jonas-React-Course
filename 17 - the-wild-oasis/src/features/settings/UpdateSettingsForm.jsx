import { useSettings } from './useSettings';

import { useUpdateSettings } from './useUpdateSettings';
import { toaster } from '../../utils/helpers';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import Spinner from '../../ui/Spinner';

export default function UpdateSettingsForm() {
    const { settings = {}, isPending } = useSettings();

    const { minimum_booking_length, maximum_booking_length, maximum_guests_per_booking, breakfast_price } =
        settings;

    const { updateSettings, isUpdating } = useUpdateSettings();

    function handleUpdate(e, field) {
        const value = Number(e.target.value);

        if (!value || settings[field] === value) return;

        toaster(updateSettings({ ...settings, [field]: e.target.value }), {
            loading: 'Updating...',
            success: 'Settings updated!',
        });
    }

    if (isPending) return <Spinner />;

    return (
        <Form>
            <FormRow label="Minimum nights/booking">
                <Input
                    type="number"
                    id="min-nights"
                    defaultValue={minimum_booking_length}
                    disabled={isUpdating}
                    onBlur={e => handleUpdate(e, 'minimum_booking_length')}
                />
            </FormRow>

            <FormRow label="Maximum nights/booking">
                <Input
                    type="number"
                    id="max-nights"
                    defaultValue={maximum_booking_length}
                    disabled={isUpdating}
                    onBlur={e => handleUpdate(e, 'maximum_booking_length')}
                />
            </FormRow>

            <FormRow label="Maximum guests/booking">
                <Input
                    type="number"
                    id="max-guests"
                    defaultValue={maximum_guests_per_booking}
                    disabled={isUpdating}
                    onBlur={e => handleUpdate(e, 'maximum_guests_per_booking')}
                />
            </FormRow>

            <FormRow label="Breakfast price">
                <Input
                    type="number"
                    id="breakfast-price"
                    defaultValue={breakfast_price}
                    disabled={isUpdating}
                    onBlur={e => handleUpdate(e, 'breakfast_price')}
                />
            </FormRow>
        </Form>
    );
}

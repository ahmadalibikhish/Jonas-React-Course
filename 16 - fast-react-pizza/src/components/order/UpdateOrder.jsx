import { useFetcher } from 'react-router';

import { updateOrder } from '../../services/apiRestaurant';
import Button from '../Button';

export default function UpdateOrder() {
    const fetcher = useFetcher();

    return (
        <fetcher.Form method="PUT" className="text-right">
            <Button type="primary">Make priority</Button>
        </fetcher.Form>
    );
}

export async function action({ params }) {
    const data = { priority: true };

    await updateOrder(params.id, data);
}

import { HiArrowRightOnRectangle } from 'react-icons/hi2';
import toast from 'react-hot-toast';

import ButtonIcon from '../../ui/ButtonIcon';
import { useLogout } from './useLogout';

export default function Logout() {
    const { logout, isPending } = useLogout();

    function handleLogout() {
        toast.promise(logout(), {
            loading: 'Login out...',
            success: 'You are logout!',
        });
    }

    return (
        <ButtonIcon onClick={handleLogout} disabled={isPending}>
            <HiArrowRightOnRectangle />
        </ButtonIcon>
    );
}

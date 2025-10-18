import { memo } from 'react';
import FormAddPost from './FormAddPost';
import Posts from './Posts';

export default memo(function Main() {
    return (
        <main>
            <FormAddPost />
            <Posts />
        </main>
    );
});

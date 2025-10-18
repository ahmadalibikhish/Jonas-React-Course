import { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { createRandomPost } from '../utils/utility';

const PostContext = createContext();

export function PostProvider({ children }) {
    const [posts, setPosts] = useState(() => Array.from({ length: 30 }, () => createRandomPost()));
    const [searchQuery, setSearchQuery] = useState('');

    const searchedPosts = useMemo(
        () =>
            searchQuery.length > 0
                ? posts.filter(post =>
                      `${post.title} ${post.body}`.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                : posts,
        [posts, searchQuery]
    );

    const handleAddPost = useCallback(function handleAddPost(post) {
        setPosts(posts => [post, ...posts]);
    }, []);

    const handleClearPosts = useCallback(function handleClearPosts() {
        setPosts([]);
    }, []);

    const value = useMemo(
        () => ({
            posts: searchedPosts,
            searchQuery,
            onClearPosts: handleClearPosts,
            setSearchQuery,
            onAddPost: handleAddPost,
        }),
        [searchedPosts, searchQuery]
    );

    return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
}

export function usePosts() {
    const context = useContext(PostContext);

    if (context === undefined) throw new Error('Context was used outside of provider');

    return context;
}

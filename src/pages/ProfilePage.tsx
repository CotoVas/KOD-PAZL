import { useContext } from 'react';
import { UsernameContext } from '../App';

export function ProfilePage() {
    const username = useContext(UsernameContext);

    return (
        <section>
            <h2>ProfilePage</h2>
            <div>hello, {username}</div>
        </section>
    );
}
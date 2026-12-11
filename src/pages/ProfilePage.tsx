import { useAuth } from '../AuthContext';

export function ProfilePage() {
    const { role } = useAuth();

    return (
        <section>
            <h2>Профиль</h2>
            <div>Роль: {role}</div>
        </section>
    );
}
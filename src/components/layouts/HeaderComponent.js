import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import '../../styles/layouts/header.css';

export default function HeaderComponent() {
    const { logout } = useAuth();
    const user = JSON.parse(sessionStorage.getItem('user'));
    return <header className="shop-nav">
        <Link to="/">Tokopedia Play</Link>
        {user ? <>
            <span>{user.userName}</span>
            <button onClick={logout}>Log out</button>
        </> : <Link to="/login">Login</Link>}
    </header>;
}

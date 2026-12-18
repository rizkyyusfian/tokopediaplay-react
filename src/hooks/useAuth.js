import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const useAuth = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const login = async (email, password) => {
        // You can perform API calls here to authenticate the user
        // For example:
        try {
            const response = await fetch('http://127.0.0.1:8000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
                const userData = await response.json();
                setUser(userData);
                setError(null);
                sessionStorage.setItem('user', JSON.stringify(userData));
            } else {
                setError('Invalid credentials');
            }
        } catch (error) {
            setError('An error occurred');
        }
    };

    const logout = () => {
        setUser(null);
        sessionStorage.removeItem('user');
        navigate('/');

    };

    return { user, error, login, logout };
};

export default useAuth;

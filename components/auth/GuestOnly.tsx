import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useUser } from '../../hooks/useUser';
import ThemedLoader from '../ThemedLoader';


const GuestOnly = ({ children }) => {
    const { user, authChecked } = useUser();
    const router = useRouter();
    useEffect(() => {
        if (authChecked && user !== null) {
            router.replace('/profile'); // Redirect to profile if authenticated
        }
    }, [authChecked, user]);

    if (!authChecked || user) {
        return (
            <ThemedLoader />
        ); // or a loading spinner
    }

    return <>{children}</>; // Render children if authenticated
} 

export default GuestOnly;
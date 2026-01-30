import { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider, db } from '../services/firebase';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen for auth state changes
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                // Fetch additional user data from Firestore (role, companyId, etc.)
                const userDoc = await getDoc(doc(db, "users", currentUser.uid));
                if (userDoc.exists()) {
                    setUser({ ...currentUser, ...userDoc.data() });
                } else {
                    // Fallback if doc doesn't exist yet (e.g. initial Google sign in)
                    setUser(currentUser);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    // Register with Email/Password
    const register = async (userData) => {
        const { email, password, name, role, mobile, companyId } = userData;
        const res = await createUserWithEmailAndPassword(auth, email, password);

        // Store extra details in Firestore
        await setDoc(doc(db, "users", res.user.uid), {
            uid: res.user.uid,
            name,
            email,
            role,
            mobile,
            companyId: companyId || null,
            createdAt: new Date()
        });

        // Update local state immediately for UI responsiveness
        setUser({ ...res.user, name, role });
        return res.user;
    };

    // Login with Email/Password
    const login = async (email, password) => {
        return await signInWithEmailAndPassword(auth, email, password);
    };

    // Google Sign In
    const googleSignIn = async () => {
        const res = await signInWithPopup(auth, googleProvider);
        // Check if user doc exists, if not create default as 'rider'
        const userDoc = await getDoc(doc(db, "users", res.user.uid));

        if (!userDoc.exists()) {
            await setDoc(doc(db, "users", res.user.uid), {
                uid: res.user.uid,
                name: res.user.displayName,
                email: res.user.email,
                role: 'rider', // Default role for Google Sign In
                createdAt: new Date()
            });
        }
        return res.user;
    };

    const logout = () => {
        return signOut(auth);
    };

    const value = {
        user,
        register,
        login,
        googleSignIn,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "./../firebase/firebase.config"
import { GoogleAuthProvider } from 'firebase/auth';

const ContextProvider = ({ children }) => {
    
    //states
    const [user, setUser] = useState({})
    const [loading, setLoading] = useState(true)



    const provider = new GoogleAuthProvider();

    //sing up
    const createAccount = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    //sing in
    const singIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    




    //save login user
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)

            setLoading(false)
        })
        return () => {
            unsubscribe
        }

    }, [])


    const logOut = () => {
        return signOut(auth)
    }

    //google login
    const googleLogin = () => {
        return signInWithPopup(auth, provider)
    }
    const authInfo = {
        createAccount,
        singIn,
        googleLogin,
        logOut,
        user,
        loading,
    }
    return <AuthContext value={authInfo}>{children}</AuthContext>
};

export default ContextProvider;
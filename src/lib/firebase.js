import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAuIe4qoZn7nau4gCLgqDFjnjR2ptvi7MY",
    authDomain: "ayush-dd897.firebaseapp.com",
    projectId: "ayush-dd897",
    storageBucket: "ayush-dd897.appspot.com",
    messagingSenderId: "599489047232",
    appId: "1:599489047232:web:79f239ebb6f48540bb5b25",
    measurementId: "G-H5FH157XE6"
};

// Initialize Firebase with error handling
let app;
try {
    app = initializeApp(firebaseConfig);
} catch (error) {
    console.error('Firebase app initialization failed:', error);
    throw new Error('Failed to initialize Firebase app');
}

// Initialize Auth with error handling
let auth;
try {
    auth = getAuth(app);

    // Set auth settings to prevent common issues
    auth.settings.appVerificationDisabledForTesting = false;

    // Ensure auth is properly configured
    if (!auth) {
        throw new Error('Firebase Auth failed to initialize');
    }
} catch (error) {
    console.error('Firebase Auth initialization failed:', error);
    throw new Error('Failed to initialize Firebase Auth');
}

// Configure auth for development if needed
if (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_USE_AUTH_EMULATOR === 'true') {
    try {
        connectAuthEmulator(auth, 'http://localhost:9099');
    } catch (error) {
        console.log('Auth emulator already connected');
    }
}

export { auth };

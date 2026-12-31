import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login when application starts
    useEffect(() => {

        const checkAuth = async () => {

            const token = localStorage.getItem("access_token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {

                const response = await api.get("/auth/me");

                setUser(response.data);

            } catch (error) {

                localStorage.removeItem("access_token");
                setUser(null);

            } finally {

                setLoading(false);

            }
        };

        checkAuth();

    }, []);


    // Login function
    const login = async (email, password) => {

        const response = await api.post("/auth/login", {
            email,
            password
        });

        const token = response.data.access_token;

        localStorage.setItem("access_token", token);

        // Fetch logged-in seller details
        const userResponse = await api.get("/auth/me");

        setUser(userResponse.data);

        return userResponse.data;
    };


    // Register function
    const register = async (name, email, password) => {

        const response = await api.post("/auth/register", {
            name,
            email,
            password
        });

        return response.data;
    };


    // Logout function
    const logout = () => {

        localStorage.removeItem("access_token");

        setUser(null);

    };


    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout
    };


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

};


export const useAuth = () => useContext(AuthContext);
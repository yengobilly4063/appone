import { useRouter } from "expo-router";
import { userContext } from "../contexts/userContext";
import { appwriteAccount, AppWriteID } from "../lib/appwrite";

type LoginRegister = {
    email: string;
    password: string;
};

export function useUser() {
    const { user, login, logout, setUser, isAuthChecked, setIsAuthChecked } = userContext();
    const router = useRouter();

    async function loginUser(input: LoginRegister) {
        try {
            const { email, password } = input;
            const newSession = await appwriteAccount.createEmailPasswordSession({
                email,
                password,
            });

            const userResponse = await appwriteAccount.get();

            if (newSession && userResponse) {
                login(userResponse);
                router.replace("/profile");
            }
        } catch (error: any) {
            throw new Error(error?.message ?? "Registration failed");
        }
    }

    async function registerUser(input: LoginRegister) {
        try {
            const { email, password } = input;
            const newUser = await appwriteAccount.create({
                userId: AppWriteID.unique(),
                email,
                password,
                name: "New user",
            });

            // removed for context
            // register(newUser);
            // await loginUser(input);

            if (newUser) {
                router.push("/login");
            }
        } catch (error: any) {
            throw new Error(error?.message ?? "Registration failed");
        }
    }

    async function logoutUser() {
        try {
            await appwriteAccount.deleteSession({ sessionId: "current" });
            setUser(null);
            logout();
        } catch (error: any) {
            throw new Error(error?.message ?? "Logout failed");
        }
    }

    async function getAuthUser() {
        try {
            const userResponse = await appwriteAccount.get();
            setUser(userResponse);
        } catch (error) {
            setUser(null);
        } finally {
            setIsAuthChecked(true);
        }
    }

    return {
        user,
        loginUser,
        registerUser,
        logoutUser,
        getAuthUser,
        isAuthChecked,
        setIsAuthChecked,
    };
}

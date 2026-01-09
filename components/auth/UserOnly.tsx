import React, { useEffect } from "react";
import { useUser } from "../../hooks/useUser";
import { useRouter } from "expo-router";
import ThemedLoader from "../ThemedLoader";

type UserOnlyProps = {
    children: React.ReactNode;
};

const UserOnly: React.FC<UserOnlyProps> = ({ children }) => {
    const { user, isAuthChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (isAuthChecked && user === null) {
            router.replace("/login");
        }
    }, [user, isAuthChecked]);

    if (!isAuthChecked || !user) {
        return <ThemedLoader />;
    }

    return <>{children}</>;
};

export default UserOnly;

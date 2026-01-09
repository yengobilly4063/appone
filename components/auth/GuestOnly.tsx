import React, { useEffect } from "react";
import { useUser } from "../../hooks/useUser";
import { useRouter } from "expo-router";
import ThemedLoader from "../ThemedLoader";

type GuestOnlyProps = {
    children: React.ReactNode;
};

const GuestOnly: React.FC<GuestOnlyProps> = ({ children }) => {
    const { user, isAuthChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (isAuthChecked && user !== null) {
            router.replace("/profile");
        }
    }, [user, isAuthChecked]);

    if (!isAuthChecked || user) {
        return <ThemedLoader />;
    }

    return <>{children}</>;
};

export default GuestOnly;

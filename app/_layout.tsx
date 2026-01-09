import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "../hooks/useTheme";
import { useUser } from "../hooks/useUser";

const RootLayout = () => {
    const { theme } = useTheme();
    const { getAuthUser } = useUser();

    useEffect(() => {
        getAuthUser();
    }, []);

    return (
        <>
            <StatusBar value="auto" />
            <Stack
                screenOptions={{
                    headerStyle: { backgroundColor: theme.navBackground },
                    headerTintColor: theme.title,
                }}
            >
                <Stack.Screen name="index" options={{ title: "AppOne" }} />
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
            </Stack>
        </>
    );
};

export default RootLayout;

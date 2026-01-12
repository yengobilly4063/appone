import React from "react";
import { Tabs } from "expo-router";
import { useTheme } from "../../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import UserOnly from "../../components/auth/UserOnly";

const DashboardLayout = () => {
    const { theme } = useTheme();

    return (
        <UserOnly>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    animation: "none",
                    tabBarStyle: {
                        backgroundColor: theme.navBackground,
                    },
                    tabBarActiveTintColor: theme.iconColorFocused,
                    tabBarInactiveTintColor: theme.iconColor,
                }}
            >
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: "Profile",
                        tabBarIcon: ({ size, focused }) => (
                            <Ionicons
                                size={size ?? 24}
                                name={focused ? "person" : "person-outline"}
                                color={focused ? theme.iconColorFocused : theme.iconColor}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="books"
                    options={{
                        title: "Books",
                        tabBarIcon: ({ size, focused }) => (
                            <Ionicons
                                size={size ?? 24}
                                name={focused ? "book" : "book-outline"}
                                color={focused ? theme.iconColorFocused : theme.iconColor}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="create"
                    options={{
                        title: "Create",
                        tabBarIcon: ({ size, focused }) => (
                            <Ionicons
                                size={size ?? 24}
                                name={focused ? "create" : "create-outline"}
                                color={focused ? theme.iconColorFocused : theme.iconColor}
                            />
                        ),
                    }}
                />

                <Tabs.Screen name="books/[id]" options={{ href: null }} />
            </Tabs>
        </UserOnly>
    );
};

export default DashboardLayout;

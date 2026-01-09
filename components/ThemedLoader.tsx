import { ActivityIndicator, ActivityIndicatorProps, ColorValue, StyleSheet } from "react-native";
import React from "react";
import ThemedView from "./ThemedView";
import { useTheme } from "../hooks/useTheme";

type ThemedLoaderProps = {
    size?: "large" | "small";
    color?: ColorValue;
} & ActivityIndicatorProps;

const ThemedLoader: React.FC<ThemedLoaderProps> = ({ size = "large", color, ...props }) => {
    const { theme } = useTheme();

    const indicatorColor = color ?? theme.text;

    return (
        <ThemedView style={styles.container}>
            <ActivityIndicator size={size} color={indicatorColor} {...props} />
        </ThemedView>
    );
};

export default ThemedLoader;

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
});

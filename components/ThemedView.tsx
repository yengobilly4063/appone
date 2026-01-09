import { View, ViewProps } from "react-native";
import React from "react";
import { useTheme } from "../hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ThemedViewProps = {
    safe?: boolean;
} & ViewProps;

const ThemedView: React.FC<ThemedViewProps> = ({ safe = false, style, children, ...props }) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    if (!safe) {
        return (
            <View style={[{ backgroundColor: theme.background }, style]} {...props}>
                {children}
            </View>
        );
    }

    return (
        <View
            style={[
                {
                    backgroundColor: theme.background,
                    paddingTop: insets.top,
                    paddingBottom: insets.bottom,
                },
                style,
            ]}
            {...props}
        >
            {children}
        </View>
    );
};

export default ThemedView;

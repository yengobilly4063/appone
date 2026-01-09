import { Text, TextProps } from "react-native";
import React from "react";
import { useTheme } from "../hooks/useTheme";

type ThemedTextProps = {
    title?: boolean;
} & TextProps;

const ThemedText: React.FC<ThemedTextProps> = ({ title = false, style, children, ...props }) => {
    const { theme } = useTheme();

    const textColor = title ? theme.title : theme.text;
    const fontWeight = title ? "bold" : "normal";

    return (
        <Text style={[{ color: textColor, fontWeight, marginBottom: 10 }, style]} {...props}>
            {children}
        </Text>
    );
};

export default ThemedText;

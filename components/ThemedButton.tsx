import { Pressable, PressableProps, StyleProp, StyleSheet, Text, TextStyle } from "react-native";
import React from "react";
import { useTheme } from "../hooks/useTheme";
import ThemedText from "./ThemedText";

type ThemedButtonProps = {
    textStyle?: StyleProp<TextStyle>;
    btnStyle?: StyleProp<TextStyle>;
    text?: string;
    children?: React.ReactNode;
} & Omit<PressableProps, "style">;

const ThemedButton: React.FC<ThemedButtonProps> = ({
    children,
    text = "Button",
    textStyle,
    btnStyle,
    ...props
}) => {
    const { Colors } = useTheme();
    return (
        <Pressable
            style={({ pressed }) => [
                styles.container,
                { backgroundColor: Colors.primary },
                pressed && styles.pressed,
                btnStyle,
            ]}
            {...props}
        >
            <ThemedText style={[styles.text, textStyle]} bottom={false}>
                {children ?? text}
            </ThemedText>
        </Pressable>
    );
};

export default ThemedButton;

const styles = StyleSheet.create({
    container: {
        width: 200,
        borderRadius: 6,
        padding: 18,
        marginVertical: 10,
    },
    pressed: { opacity: 0.8 },
    text: {
        color: "#f2f2f2",
        fontWeight: "600",
        borderRadius: 5,
        textAlign: "center",
    },
});

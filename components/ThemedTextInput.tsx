import { StyleSheet, TextInput, TextInputProps } from "react-native";
import React from "react";
import { useTheme } from "../hooks/useTheme";

type ThemedTextInputProps = {} & TextInputProps;

const ThemedTextInput: React.FC<ThemedTextInputProps> = ({ style, ...props }) => {
    const { theme } = useTheme();

    return (
        <TextInput
            style={[
                styles.container,
                { backgroundColor: theme.uiBackground, color: theme.text },
                style,
            ]}
            {...props}
        />
    );
};

export default ThemedTextInput;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 6,
        marginBottom: 5,
        minWidth: 100,
    },
});

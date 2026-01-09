import { StyleSheet, Text, TextProps } from "react-native";
import React from "react";
import { Colors } from "../constants/colors";
import ThemedText from "./ThemedText";

type ThemedErrorMessageProps = {
    error?: string | Error | null;
} & TextProps;

const ThemedErrorMessage: React.FC<ThemedErrorMessageProps> = ({
    error = null,
    style,
    ...props
}) => {
    if (!error) return null;

    const message = typeof error === "string" ? error : error.message;

    return (
        <>
            <ThemedText style={[{}, styles.error, style]} {...props}>
                {message}
            </ThemedText>
        </>
    );
};

export default ThemedErrorMessage;

const styles = StyleSheet.create({
    error: {
        color: Colors.warning,
        padding: 10,
        borderColor: Colors.warning,
        backgroundColor: Colors.wairningBackground,
        borderWidth: 1,
        borderRadius: 6,
        marginHorizontal: 10,
    },
});

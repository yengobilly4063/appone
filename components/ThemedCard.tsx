import { StyleSheet, View, ViewProps } from "react-native";
import React from "react";
import { useTheme } from "../hooks/useTheme";

type ThemedCardProps = {} & ViewProps;

const ThemedCard: React.FC<ThemedCardProps> = ({ style, children, ...props }) => {
    const { theme } = useTheme();

    return (
        <View style={[{ backgroundColor: theme.uiBackground }, styles.card, style]} {...props}>
            {children}
        </View>
    );
};

export default ThemedCard;

const styles = StyleSheet.create({
    card: {
        borderRadius: 5,
        padding: 20,
    },
});

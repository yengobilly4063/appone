import { StyleSheet } from "react-native";
import React from "react";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";

const Books = () => {
    return (
        <ThemedView style={styles.container} safe>
            <Spacer />
            <ThemedText title style={styles.heading}>
                Your Reading List
            </ThemedText>
            <Spacer />
        </ThemedView>
    );
};

export default Books;

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "stretch" },
    heading: { fontWeight: "bold", fontSize: 18, textAlign: "center" },
});

import { StyleSheet } from "react-native";
import React, { useEffect } from "react";
import ThemedView from "../../../components/ThemedView";
import ThemedButton from "../../../components/ThemedButton";
import ThemedCard from "../../../components/ThemedCard";
import Spacer from "../../../components/Spacer";
import ThemedText from "../../../components/ThemedText";
import { useLocalSearchParams } from "expo-router";

const BookDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <ThemedView safe style={styles.container}>
            <ThemedText title>Book Details {id}</ThemedText>
        </ThemedView>
    );
};

export default BookDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignSelf: "stretch",
        paddingHorizontal: 10,
    },
});

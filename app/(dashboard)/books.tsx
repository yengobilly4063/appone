import { FlatList, Pressable, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import { useBooks } from "../../hooks/useBooks";
import { useUser } from "../../hooks/useUser";
import ThemedCard from "../../components/ThemedCard";
import { Colors } from "../../constants/colors";
import { useRouter } from "expo-router";

const Books = () => {
    const { fetchBooks, books, setBooks, subscribeToBooks } = useBooks();
    const { user } = useUser();
    const router = useRouter();

    function navigateToBookDetailsPage(bookId: string) {
        router.push(`/books/${bookId}`);
    }

    useEffect(() => {
        const unsubscribe = subscribeToBooks();

        if (user) {
            fetchBooks();
        } else {
            setBooks([]);
        }

        return () => {
            unsubscribe();
        };
    }, [user]);

    return (
        <ThemedView style={styles.container} safe>
            <Spacer />
            <ThemedText title style={styles.heading}>
                Your Reading List
            </ThemedText>
            <Spacer />

            <FlatList
                data={books}
                keyExtractor={(book) => book.$id}
                renderItem={({ item: book }) => (
                    <Pressable onPress={() => navigateToBookDetailsPage(book.$id)}>
                        <ThemedCard style={styles.card}>
                            <ThemedText title>{book.title}</ThemedText>
                            <ThemedText>Written by: {book.author}</ThemedText>
                        </ThemedCard>
                    </Pressable>
                )}
            />
        </ThemedView>
    );
};

export default Books;

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "stretch" },
    heading: { fontWeight: "bold", fontSize: 18, textAlign: "center" },
    list: { marginTop: 40 },
    card: {
        width: "90%",
        marginHorizontal: "5%",
        marginVertical: 10,
        padding: 10,
        paddingLeft: 14,
        borderLeftColor: Colors.primary,
        borderLeftWidth: 4,
    },
});

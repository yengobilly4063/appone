import { StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import ThemedView from "../../../components/ThemedView";
import ThemedButton from "../../../components/ThemedButton";
import ThemedCard from "../../../components/ThemedCard";
import Spacer from "../../../components/Spacer";
import ThemedText from "../../../components/ThemedText";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useBooks } from "../../../hooks/useBooks";
import { Book } from "../../../stores/bookStore";
import ThemedLoader from "../../../components/ThemedLoader";
import ThemedErrorMessage from "../../../components/ThemedErrorMessage";
import { Colors } from "../../../constants/colors";

const BookDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { fetchBookById, deleteBook } = useBooks();
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const router = useRouter();

    async function handleBookDelete() {
        await deleteBook(id);
        setBook(null);
        router.replace("/books");
    }

    useEffect(() => {
        async function loadBook() {
            try {
                const data = await fetchBookById(id);
                setBook(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadBook();
    }, [id]);

    return (
        <ThemedView safe style={styles.container}>
            {loading && <ThemedLoader />}
            {!error && <ThemedErrorMessage error={error} />}

            {book && (
                <>
                    <ThemedCard style={styles.card}>
                        <ThemedText title style={styles.title}>
                            {book.title}
                        </ThemedText>
                        <ThemedText>Writteb by {book.author}</ThemedText>
                        <ThemedText title>Book description</ThemedText>

                        <ThemedText>{book.description}</ThemedText>
                    </ThemedCard>

                    <Spacer height={10} />
                    <ThemedButton
                        btnStyle={{ ...styles.delete }}
                        textStyle={{ color: "#fff", textAlign: "center" }}
                        onPress={handleBookDelete}
                    >
                        Delete
                    </ThemedButton>
                </>
            )}
        </ThemedView>
    );
};

export default BookDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignSelf: "stretch",
        paddingHorizontal: 15,
        justifyContent: "center",
    },
    title: { fontSize: 22, marginVertical: 10 },
    card: { margin: 10 },
    delete: { backgroundColor: Colors.warning, alignSelf: "center" },
});

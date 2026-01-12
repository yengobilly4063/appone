import { StyleSheet, TouchableWithoutFeedback } from "react-native";
import React, { useState } from "react";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import Spacer from "../../components/Spacer";
import ThemedButton from "../../components/ThemedButton";
import { useKeyboard } from "../../hooks/useKeyboard";
import { useRouter } from "expo-router";
import { useBooks } from "../../hooks/useBooks";
import ThemedTextInput from "../../components/ThemedTextInput";

const Create = () => {
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();
    const { createBook } = useBooks();
    const { dismissKeyboard } = useKeyboard();

    function handleSubmit() {
        try {
            console.log("Creating book...");
            setLoading(true);
        } catch (error) {
            // set error message
        } finally {
            setLoading(false);
        }
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ThemedView style={styles.container}>
                <ThemedText title style={styles.heading}>
                    Add a New Book
                </ThemedText>
                <Spacer />

                {/* title */}
                <ThemedTextInput
                    style={styles.input}
                    placeholder="Book Title"
                    value={title}
                    onChangeText={setTitle}
                />

                {/* author */}
                <ThemedTextInput
                    style={styles.input}
                    placeholder="Book Author"
                    value={author}
                    onChangeText={setAuthor}
                />

                {/* description */}
                <ThemedTextInput
                    style={styles.input}
                    placeholder="Book Description"
                    value={description}
                    onChangeText={setDescription}
                    multiline={true}
                />

                <ThemedButton onPress={handleSubmit} disabled={loading}>
                    {loading ? "Saving..." : "Create Book"}
                </ThemedButton>
            </ThemedView>
        </TouchableWithoutFeedback>
    );
};

export default Create;

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    heading: { fontWeight: "bold", fontSize: 18, textAlign: "center" },
    input: { width: "80%", marginBottom: 10 },
});

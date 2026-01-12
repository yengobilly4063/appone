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
import { useUser } from "../../hooks/useUser";

const Create = () => {
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();
    const { createBook } = useBooks();
    const { dismissKeyboard } = useKeyboard();
    const { user } = useUser();

    function resetFields() {
        setAuthor("");
        setTitle("");
        setDescription("");
    }

    async function handleSubmit() {
        if (!title.trim() || !author.trim() || !description.trim()) return;

        try {
            setLoading(true);

            await createBook({ title, author, description, userId: user?.$id });
            // reset fields
            resetFields();

            // redirect user
            router.replace("/books");
        } catch (error: any) {
            console.log(error?.message);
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
                    style={[styles.input, styles.multiline]}
                    placeholder="Book Description"
                    value={description}
                    onChangeText={setDescription}
                    multiline={true}
                />

                <ThemedButton
                    textStyle={styles.createBtn}
                    onPress={handleSubmit}
                    disabled={loading}
                >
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
    input: { width: "80%", marginBottom: 10, textAlign: "left" },
    createBtn: { color: "#fff" },
    multiline: { padding: 20, borderRadius: 6, minHeight: 100, marginHorizontal: 40 },
});

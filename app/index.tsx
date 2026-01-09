import { StyleSheet, Text } from "react-native";
import { Link } from "expo-router";
import React from "react";

// themed components
import ThemedView from "../components/ThemedView";
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/Spacer";
import ThemedText from "../components/ThemedText";

function Home() {
    return (
        <ThemedView style={styles.container}>
            <ThemedLogo />

            <ThemedText style={styles.title} title>
                The number 1
            </ThemedText>
            <Spacer height={10} />

            <ThemedText>Reading List App</ThemedText>
            <Spacer />

            {/* navigations */}
            <Link style={styles.link} href={`/login`}>
                <ThemedText>Login</ThemedText>
            </Link>
            <Spacer height={10} />
            <Link style={styles.link} href={`/register`}>
                <ThemedText>Register</ThemedText>
            </Link>
            <Spacer height={10} />
            <Link style={styles.link} href={`/profile`}>
                <ThemedText>Profile</ThemedText>
            </Link>
        </ThemedView>
    );
}

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontWeight: "bold",
        fontSize: 18,
    },
    link: {
        color: "blue",
        // marginVertical: 10,
        borderBottomWidth: 1,
    },
});

import { StyleSheet } from "react-native";
import React from "react";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import { useUser } from "../../hooks/useUser";
import ThemedButton from "../../components/ThemedButton";

const Profile = () => {
    const { user, logoutUser, isAuthChecked } = useUser();

    if (!isAuthChecked || !useUser) {
        return <ThemedView>Loading...</ThemedView>;
    }

    return (
        <ThemedView style={styles.container}>
            <ThemedText title style={styles.heading}>
                {user?.email}
            </ThemedText>
            <Spacer />

            <ThemedText>Time to start reading some books...</ThemedText>
            <Spacer />

            <ThemedButton
                text="Logout"
                onPress={logoutUser}
                btnStyle={{ width: "auto" }}
                textStyle={{ color: "#f2f2f2" }}
            />
        </ThemedView>
    );
};

export default Profile;

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    heading: { fontWeight: "bold", fontSize: 18, textAlign: "center" },
});

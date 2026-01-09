import { StyleSheet, TouchableWithoutFeedback } from "react-native";
import React, { useState } from "react";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import Spacer from "../../components/Spacer";
import { Link } from "expo-router";
import ThemedButton from "../../components/ThemedButton";
import { useKeyboard } from "../../hooks/useKeyboard";
import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "../../lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import RHFThemedTextInput from "../../components/RHFThemedTextInput";
import { useUser } from "../../hooks/useUser";
import ThemedErrorMessage from "../../components/ThemedErrorMessage";

const Login = () => {
    const [error, setError] = useState<string | null>(null);
    const { loginUser } = useUser();
    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onTouched",
        reValidateMode: "onChange",
    });

    const { dismissKeyboard } = useKeyboard();

    async function handleLoginSubmit(formData: LoginFormData) {
        setError(null);
        try {
            await loginUser(formData);
        } catch (error: any) {
            setError(error.message);
        }
    }

    const loginText = isSubmitting ? "Loggin in..." : "Login";

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ThemedView style={styles.container}>
                <Spacer />
                <ThemedText title style={styles.title}>
                    Login to your account
                </ThemedText>

                <RHFThemedTextInput
                    control={control}
                    name="email"
                    placeholder="Email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={{ width: "80%" }}
                />

                <Spacer height={10} />

                <RHFThemedTextInput
                    control={control}
                    name="password"
                    placeholder="Password"
                    secureTextEntry
                    style={{ width: "80%" }}
                />

                <ThemedButton onPress={handleSubmit(handleLoginSubmit)} text={loginText} />

                {/* Error messages */}
                <Spacer height={20} />
                <ThemedErrorMessage error={error} />

                {/* Links */}
                <Spacer height={100} />
                <Link href={`/register`}>
                    <ThemedText style={styles.link}>Register instead</ThemedText>
                </Link>
            </ThemedView>
        </TouchableWithoutFeedback>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    title: { textAlign: "center", fontSize: 18 },
    link: { textAlign: "center" },
});

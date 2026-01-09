import { StyleSheet, TouchableWithoutFeedback } from "react-native";
import React, { useState } from "react";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import Spacer from "../../components/Spacer";
import { Link } from "expo-router";
import ThemedButton from "../../components/ThemedButton";
import { useKeyboard } from "../../hooks/useKeyboard";
import RHFThemedTextInput from "../../components/RHFThemedTextInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { RegisterFormData, registerSchema } from "../../lib/validation";
import { useUser } from "../../hooks/useUser";
import ThemedErrorMessage from "../../components/ThemedErrorMessage";

const Register = () => {
    const [error, setError] = useState<string | null>(null);
    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onTouched",
        reValidateMode: "onChange",
    });
    const { user, registerUser } = useUser();
    const { dismissKeyboard } = useKeyboard();

    async function handleRegisterSubmit(formData: RegisterFormData) {
        try {
            await registerUser(formData);
        } catch (error: any) {
            setError(error);
        }
    }

    const registerText = isSubmitting ? "Registering..." : "Register";

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ThemedView style={styles.container}>
                <Spacer />
                <ThemedText title style={styles.title}>
                    Register for an account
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

                <ThemedButton onPress={handleSubmit(handleRegisterSubmit)} text={registerText} />

                {/* Error messages */}
                <Spacer height={20} />
                <ThemedErrorMessage error={error} />

                {/* Links */}
                <Spacer height={100} />
                <Link href={`/login`}>
                    <ThemedText style={styles.link}>Login instead</ThemedText>
                </Link>
            </ThemedView>
        </TouchableWithoutFeedback>
    );
};

export default Register;

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    title: { textAlign: "center", fontSize: 18 },
    link: { textAlign: "center" },
});

import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import ThemedTextInput from "./ThemedTextInput";
import ThemedText from "./ThemedText";
import { StyleProp, TextStyle } from "react-native";

type RHFThemedTextInputProps<T extends FieldValues> = {
    control: Control<T>;
    name: Path<T>;
    errorStyles?: StyleProp<TextStyle>;
    inputStyles?: StyleProp<TextStyle>;
} & React.ComponentProps<typeof ThemedTextInput>;

function RHFThemedTextInput<T extends FieldValues>({
    control,
    name,
    errorStyles,
    inputStyles,
    ...inputProps
}: RHFThemedTextInputProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { value, onChange, onBlur }, fieldState }) => {
                return (
                    <>
                        <ThemedTextInput
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            style={[inputProps.style, inputStyles]}
                            {...inputProps}
                        />
                        {fieldState.error && (
                            <ThemedText
                                style={[
                                    {
                                        color: "red",
                                        textAlign: "center",
                                    },
                                    errorStyles,
                                ]}
                            >
                                {fieldState.error.message}
                            </ThemedText>
                        )}
                    </>
                );
            }}
        />
    );
}

export default RHFThemedTextInput;

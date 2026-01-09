import React from "react";
import { View, ViewProps, DimensionValue } from "react-native";

type SpacerProps = {
    width?: DimensionValue;
    height?: DimensionValue;
} & ViewProps;

const Spacer: React.FC<SpacerProps> = ({
    width = "100%",
    height = 40,
    children,
    style,
    ...props
}) => {
    return (
        <View style={[{ width, height }, style]} {...props}>
            {children}
        </View>
    );
};

export default Spacer;

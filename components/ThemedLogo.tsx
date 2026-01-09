import { StyleSheet, Image, ImageProps } from "react-native";
import React from "react";
import { useLogo } from "../hooks/useLogo";

type ThemedLogoProps = {} & ImageProps;

const ThemedLogo: React.FC<ThemedLogoProps> = ({ style, ...props }) => {
    const { logo } = useLogo();

    return <Image source={logo} style={[{}, styles.logo, style]} {...props} />;
};

export default ThemedLogo;

const styles = StyleSheet.create({
    logo: {
        width: 100,
        height: 100,
    },
});

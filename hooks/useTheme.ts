import { useColorScheme } from "react-native";
import { Theme, Colors } from "../constants/colors";

export function useTheme() {
    const colorScheme = useColorScheme() ?? Theme.Light;
    const theme = Colors[colorScheme];

    return { colorScheme, theme, Colors, Theme };
}

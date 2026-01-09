import { useTheme } from "./useTheme";
import LightLogo from "../assets/img/logo_light.png";
import DarkLogo from "../assets/img/logo_dark.png";

export function useLogo() {
    const { colorScheme } = useTheme();
    const logo = colorScheme === "dark" ? DarkLogo : LightLogo;
    return { logo };
}

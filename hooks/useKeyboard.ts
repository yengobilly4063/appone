import { Keyboard } from "react-native";

export function useKeyboard() {
    function dismissKeyboard() {
        Keyboard.dismiss();
    }

    return { dismissKeyboard };
}

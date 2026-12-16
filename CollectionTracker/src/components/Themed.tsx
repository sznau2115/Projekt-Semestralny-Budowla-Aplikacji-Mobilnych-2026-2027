import {
    StyleSheet,
    Text as RNText,
    TextInput as RNTextInput,
    TextInputProps,
    TextProps,
} from "react-native";
import { colors } from "../theme";

export function Text({ style, ...rest }: TextProps) {
    return <RNText {...rest} style={[styles.text, style]} />;
}

export function TextInput({ style, ...rest }: TextInputProps) {
    return (
        <RNTextInput
            placeholderTextColor={colors.textMuted}
            selectionColor={colors.accent}
            keyboardAppearance="dark"
            {...rest}
            style={[styles.input, style]}
        />
    );
}

const styles = StyleSheet.create({
    text: { color: colors.text },
    input: { color: colors.text },
});
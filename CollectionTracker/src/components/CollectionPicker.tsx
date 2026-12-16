import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "./Themed";
import { colors } from "../theme";

type Option = { id: string; name: string };

type Props = {
    options: Option[];
    selectedId: string | null;
    onSelect: (id: string) => void;
};

export default function CollectionPicker({ options, selectedId, onSelect }: Props) {
    return (
        <View style={styles.chips}>
            {options.map((o) => {
                const active = o.id === selectedId;
                return (
                    <Pressable
                        key={o.id}
                        onPress={() => onSelect(o.id)}
                        style={[styles.chip, active && styles.chipActive]}
                    >
                        <Text style={active ? styles.textActive : undefined}>{o.name}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    chip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    chipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
    textActive: { color: colors.accentText, fontWeight: "600" },
});
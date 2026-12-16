import { useState } from "react";
import { Button, ScrollView, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, TextInput } from "../../components/Themed";
import { createItem } from "../../db/itemRepository";
import { todayIso } from "../../domain/dates";
import { FieldErrors, validateItemInput } from "../../domain/validation";
import { colors } from "../../theme";

export default function NewItemScreen() {
    const router = useRouter();
    const { collectionId } = useLocalSearchParams<{ collectionId: string }>();

    const [name, setName] = useState("");
    const [value, setValue] = useState("");
    const [dateAcquired, setDateAcquired] = useState(todayIso());
    const [errors, setErrors] = useState<FieldErrors>({});

    async function onSave() {
        const result = validateItemInput({
            name,
            value,
            dateAcquired,
            parentId: collectionId ?? null,
        });
        if (!result.ok) {
            setErrors(result.errors);
            return;
        }
        await createItem(result.value);
        router.back();
    }

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.content}
            contentInsetAdjustmentBehavior="automatic"
            automaticallyAdjustKeyboardInsets
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
        >
            <Text style={styles.label}>Nazwa *</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="np. Moneta 1 zł 1923"
            />
            {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

            <Text style={styles.label}>Wartość (zł) *</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={setValue}
                placeholder="np. 12,50"
                keyboardType="decimal-pad"
            />
            {errors.value ? <Text style={styles.error}>{errors.value}</Text> : null}

            <Text style={styles.label}>Data nabycia *</Text>
            <TextInput
                style={styles.input}
                value={dateAcquired}
                onChangeText={setDateAcquired}
                placeholder="RRRR-MM-DD"
                autoCapitalize="none"
            />
            {errors.dateAcquired ? (
                <Text style={styles.error}>{errors.dateAcquired}</Text>
            ) : null}

            {errors.parentId ? (
                <Text style={styles.error}>{errors.parentId}</Text>
            ) : null}

            <Button title="Zapisz" onPress={onSave} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16, paddingBottom: 48 },
    label: { fontSize: 16, fontWeight: "600", marginTop: 12, marginBottom: 4 },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: 10,
    },
    error: { color: colors.danger, marginTop: 4 },
});
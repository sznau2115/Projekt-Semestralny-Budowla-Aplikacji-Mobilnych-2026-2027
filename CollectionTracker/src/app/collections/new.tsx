import { useState } from "react";
import { Button, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Text, TextInput } from "../../components/Themed";
import { createCollection } from "../../db/collectionRepository";
import { validateCollectionInput } from "../../domain/collectionValidation";
import { colors } from "../../theme";

export default function NewCollectionScreen() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState<string | null>(null);

    async function onSave() {
        const result = validateCollectionInput({ name, description });
        if (!result.ok) {
            setError(result.errors.name ?? null);
            return;
        }
        await createCollection(result.value.name, result.value.description);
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
                onChangeText={(t) => {
                    setName(t);
                    setError(null);
                }}
                placeholder="np. Monety"
            />
            {error !== null ? <Text style={styles.error}>{error}</Text> : null}

            <Text style={styles.label}>Opis</Text>
            <TextInput
                style={[styles.input, styles.multiline]}
                value={description}
                onChangeText={setDescription}
                placeholder="opcjonalnie"
                multiline
            />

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
    multiline: { minHeight: 80, textAlignVertical: "top" },
    error: { color: colors.danger, marginTop: 4 },
});
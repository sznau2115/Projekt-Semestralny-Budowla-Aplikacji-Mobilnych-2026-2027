import { useEffect, useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, View } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Text, TextInput } from "../../../components/Themed";
import {
    deleteCollection,
    getCollection,
    updateCollection,
} from "../../../db/collectionRepository";
import { validateCollectionInput } from "../../../domain/collectionValidation";
import { colors } from "../../../theme";

export default function EditCollectionScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    const [loaded, setLoaded] = useState(false);
    const [found, setFound] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        (async () => {
            const c = await getCollection(id);
            if (!active) return;
            if (c) {
                setFound(true);
                setName(c.name);
                setDescription(c.description ?? "");
            }
            setLoaded(true);
        })();
        return () => {
            active = false;
        };
    }, [id]);

    async function onSave() {
        const result = validateCollectionInput({ name, description });
        if (!result.ok) {
            setError(result.errors.name ?? null);
            return;
        }
        await updateCollection(id, result.value.name, result.value.description);
        router.back();
    }

    function onDelete() {
        Alert.alert("Usunąć kolekcję?", `„${name}” zostanie usunięta.`, [
            { text: "Anuluj", style: "cancel" },
            {
                text: "Usuń",
                style: "destructive",
                onPress: async () => {
                    try {
                        await deleteCollection(id);
                        router.dismissTo("/");
                    } catch (e) {
                        if (e instanceof Error && e.name === "CollectionHasItemsError") {
                            Alert.alert("Nie można usunąć", e.message);
                        } else {
                            throw e;
                        }
                    }
                },
            },
        ]);
    }

    if (!loaded) {
        return <View style={styles.empty} />;
    }

    if (!found) {
        return (
            <View style={styles.empty}>
                <Text>Nie znaleziono kolekcji.</Text>
            </View>
        );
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
            <Stack.Screen options={{ title: "Edytuj kolekcję" }} />

            <Text style={styles.label}>Nazwa *</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={(t) => {
                    setName(t);
                    setError(null);
                }}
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

            <View style={styles.buttons}>
                <Button title="Zapisz zmiany" onPress={onSave} />
                <Button title="Usuń kolekcję" color={colors.danger} onPress={onDelete} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16, paddingBottom: 48 },
    empty: { flex: 1, padding: 16, backgroundColor: colors.background },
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
    buttons: { marginTop: 24, gap: 12 },
});
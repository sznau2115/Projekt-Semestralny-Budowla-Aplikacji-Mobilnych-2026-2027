import { useEffect, useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, View } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import CollectionPicker from "../../components/CollectionPicker";
import { Text, TextInput } from "../../components/Themed";
import { CollectionSummary, listCollectionSummaries } from "../../db/collectionRepository";
import { deleteItem, getItem, updateItem } from "../../db/itemRepository";
import { formatMinor } from "../../domain/money";
import { FieldErrors, validateItemInput } from "../../domain/validation";
import { colors } from "../../theme";
import { Item } from "../../types";

export default function EditItemScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    const [item, setItem] = useState<Item | null>(null);
    const [collections, setCollections] = useState<CollectionSummary[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [name, setName] = useState("");
    const [value, setValue] = useState("");
    const [dateAcquired, setDateAcquired] = useState("");
    const [parentId, setParentId] = useState<string | null>(null);
    const [errors, setErrors] = useState<FieldErrors>({});

    useEffect(() => {
        let active = true;
        (async () => {
            const [found, cols] = await Promise.all([getItem(id), listCollectionSummaries()]);
            if (!active) return;
            setCollections(cols);
            if (found) {
                setItem(found);
                setName(found.name);
                setValue(formatMinor(found.valueMinor));
                setDateAcquired(found.dateAcquired);
                setParentId(found.parentId);
            }
            setLoaded(true);
        })();
        return () => {
            active = false;
        };
    }, [id]);

    async function onSave() {
        if (item === null) return;
        const result = validateItemInput({ name, value, dateAcquired, parentId });
        if (!result.ok) {
            setErrors(result.errors);
            return;
        }
        await updateItem(item.id, { ...result.value, photoUri: item.photoUri });
        router.back();
    }

    function onDelete() {
        if (item === null) return;
        Alert.alert("Usunąć przedmiot?", `„${item.name}” zostanie usunięty.`, [
            { text: "Anuluj", style: "cancel" },
            {
                text: "Usuń",
                style: "destructive",
                onPress: async () => {
                    await deleteItem(item.id);
                    router.dismiss(2);
                },
            },
        ]);
    }

    if (!loaded) {
        return <View style={styles.empty} />;
    }

    if (item === null) {
        return (
            <View style={styles.empty}>
                <Text>Nie znaleziono przedmiotu.</Text>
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
            <Stack.Screen options={{ title: "Edytuj przedmiot" }} />

            <Text style={styles.label}>Nazwa *</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />
            {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

            <Text style={styles.label}>Wartość (zł) *</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={setValue}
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

            <Text style={styles.label}>Kolekcja *</Text>
            <CollectionPicker
                options={collections}
                selectedId={parentId}
                onSelect={setParentId}
            />
            {errors.parentId ? <Text style={styles.error}>{errors.parentId}</Text> : null}

            <View style={styles.buttons}>
                <Button title="Zapisz zmiany" onPress={onSave} />
                <Button title="Usuń przedmiot" color={colors.danger} onPress={onDelete} />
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
    error: { color: colors.danger, marginTop: 4 },
    buttons: { marginTop: 24, gap: 12 },
});
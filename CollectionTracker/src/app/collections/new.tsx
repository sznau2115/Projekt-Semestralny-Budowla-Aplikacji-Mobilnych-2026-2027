import { useState } from "react";
import {
    Button,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createItem } from "../../db/itemRepository";
import { todayIso } from "../../domain/dates";
import { FieldErrors, validateItemInput } from "../../domain/validation";

export default function NewItemScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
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
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                 style={styles.flex}
                    contentInsetAdjustmentBehavior="automatic"
                    contentContainerStyle={[styles.content, { paddingBottom: 16 + insets.bottom }]}
                    keyboardShouldPersistTaps="handled"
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
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1, backgroundColor: "#f0f4ff" },
    content: { padding: 16 },
    label: { fontSize: 16, fontWeight: "600", marginTop: 12, marginBottom: 4 },
    input: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#c7d0e8",
        borderRadius: 8,
        padding: 10,
    },
    error: { color: "#c0392b", marginTop: 4 },
});
import { useCallback, useState } from "react";
import { Button, ScrollView, StyleSheet, View } from "react-native";
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { Text } from "../../../components/Themed";
import { getCollection } from "../../../db/collectionRepository";
import { getItem } from "../../../db/itemRepository";
import { formatMinor } from "../../../domain/money";
import { colors } from "../../../theme";
import { Collection, Item } from "../../../types";

function Field(props: { label: string; value: string }) {
    return (
        <View style={styles.field}>
            <Text style={styles.label}>{props.label}</Text>
            <Text style={styles.value}>{props.value}</Text>
        </View>
    );
}

export default function ItemDetailsScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [item, setItem] = useState<Item | null>(null);
    const [collection, setCollection] = useState<Collection | null>(null);
    const [loaded, setLoaded] = useState(false);

    useFocusEffect(
        useCallback(() => {
            let active = true;
            (async () => {
                const found = await getItem(id);
                const parent = found ? await getCollection(found.parentId) : null;
                if (active) {
                    setItem(found);
                    setCollection(parent);
                    setLoaded(true);
                }
            })();
            return () => {
                active = false;
            };
        }, [id]),
    );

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
        >
            <Stack.Screen options={{ title: item.name }} />

            <Field label="Nazwa" value={item.name} />
            <Field label="Wartość" value={`${formatMinor(item.valueMinor)} zł`} />
            <Field label="Data nabycia" value={item.dateAcquired} />
            <Field label="Kolekcja" value={collection?.name ?? "—"} />

            <View style={styles.buttons}>
                <Button
                    title="Edytuj"
                    onPress={() =>
                        router.push({ pathname: "/items/[id]", params: { id: item.id } })
                    }
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16, paddingBottom: 48 },
    empty: { flex: 1, padding: 16, backgroundColor: colors.background },
    field: { marginBottom: 16 },
    label: { fontSize: 14, color: colors.textMuted, marginBottom: 2 },
    value: { fontSize: 20, fontWeight: "600" },
    buttons: { marginTop: 8 },
});
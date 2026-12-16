import { useCallback, useState } from "react";
import { Button, FlatList, Pressable, StyleSheet, View } from "react-native";
import {
    Stack,
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import { Text } from "../../components/Themed";
import { getCollection } from "../../db/collectionRepository";
import { listItemsByCollection } from "../../db/itemRepository";
import { formatMinor } from "../../domain/money";
import { sumValueMinor } from "../../domain/summary";
import { colors } from "../../theme";
import { Collection, Item } from "../../types";

export default function CollectionDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [collection, setCollection] = useState<Collection | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [loaded, setLoaded] = useState(false);

    const load = useCallback(async () => {
        const c = await getCollection(id);
        const list = await listItemsByCollection(id);
        setCollection(c);
        setItems(list);
        setLoaded(true);
    }, [id]);

    useFocusEffect(
        useCallback(() => {
            load();
        }, [load]),
    );

    if (!loaded) {
        return <View style={styles.empty} />;
    }

    if (collection === null) {
        return (
            <View style={styles.empty}>
                <Text>Nie znaleziono kolekcji.</Text>
            </View>
        );
    }

    return (
        <FlatList
            style={styles.screen}
            contentContainerStyle={styles.content}
            contentInsetAdjustmentBehavior="automatic"
            data={items}
            keyExtractor={(i) => i.id}
            ListHeaderComponent={
                <View>
                    <Stack.Screen
                        options={{
                            title: collection.name,
                            headerRight: () => (
                                <Button
                                    title="Edytuj"
                                    onPress={() =>
                                        router.push({
                                            pathname: "/collections/edit/[id]",
                                            params: { id },
                                        })
                                    }
                                />
                            ),
                        }}
                    />
                    {collection.description ? (
                        <Text style={styles.description}>{collection.description}</Text>
                    ) : null}
                    <Text style={styles.summary}>
                        {items.length} przedm. · razem {formatMinor(sumValueMinor(items))} zł
                    </Text>
                </View>
            }
            ListEmptyComponent={<Text>Brak przedmiotów w tej kolekcji.</Text>}
            renderItem={({ item }) => (
                <Pressable
                    style={styles.row}
                    onPress={() =>
                        router.push({
                            pathname: "/items/details/[id]",
                            params: { id: item.id },
                        })
                    }
                >
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.meta}>
                        {formatMinor(item.valueMinor)} zł · {item.dateAcquired}
                    </Text>
                </Pressable>
            )}
            ListFooterComponent={
                <View style={styles.footer}>
                    <Button
                        title="Dodaj przedmiot"
                        onPress={() =>
                            router.push({
                                pathname: "/items/new",
                                params: { collectionId: id },
                            })
                        }
                    />
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16, paddingBottom: 48 },
    empty: { flex: 1, padding: 16, backgroundColor: colors.background },
    description: { marginBottom: 8, color: colors.textMuted },
    summary: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
    row: {
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    name: { fontSize: 18, fontWeight: "600" },
    meta: { color: colors.textMuted },
    footer: { marginTop: 16 },
});
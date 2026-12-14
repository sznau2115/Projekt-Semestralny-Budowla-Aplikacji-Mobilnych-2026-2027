import { useCallback, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import {
    CollectionSummary,
    createCollection,
    listCollectionSummaries,
} from "../db/collectionRepository";
import { formatMinor } from "../domain/money";

export default function CollectionListScreen() {
    const [collections, setCollections] = useState<CollectionSummary[]>([]);

    const load = useCallback(async () => {
        setCollections(await listCollectionSummaries());
    }, []);

    // odświeża listę za każdym razem, gdy ekran wraca na wierzch
    useFocusEffect(
        useCallback(() => {
            load();
        }, [load]),
    );

    async function addTestCollection() {
        await createCollection(`Kolekcja ${collections.length + 1}`);
        await load();
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={collections}
                keyExtractor={(c) => c.id}
                ListEmptyComponent={<Text>Brak kolekcji.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text>
                            {item.itemCount} przedm. · {formatMinor(item.totalValueMinor)} zł
                        </Text>
                    </View>
                )}
            />
            <Button title="Dodaj testową kolekcję" onPress={addTestCollection} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#f0f4ff" },
    row: { paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth },
    name: { fontSize: 18, fontWeight: "600" },
});
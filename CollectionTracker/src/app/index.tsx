import { useCallback, useState } from "react";
import { Button, FlatList, Pressable, StyleSheet, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Text } from "../components/Themed";
import {
    CollectionSummary,
    listCollectionSummaries,
} from "../db/collectionRepository";
import { formatMinor } from "../domain/money";
import { colors } from "../theme";

export default function CollectionListScreen() {
    const router = useRouter();
    const [collections, setCollections] = useState<CollectionSummary[]>([]);

    const load = useCallback(async () => {
        setCollections(await listCollectionSummaries());
    }, []);

    useFocusEffect(
        useCallback(() => {
            load();
        }, [load]),
    );

    return (
        <FlatList
            style={styles.screen}
            contentContainerStyle={styles.content}
            contentInsetAdjustmentBehavior="automatic"
            data={collections}
            keyExtractor={(c) => c.id}
            ListEmptyComponent={<Text>Brak kolekcji.</Text>}
            renderItem={({ item }) => (
                <Pressable
                    style={styles.row}
                    onPress={() =>
                        router.push({
                            pathname: "/collections/[id]",
                            params: { id: item.id },
                        })
                    }
                >
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.meta}>
                        {item.itemCount} przedm. · {formatMinor(item.totalValueMinor)} zł
                    </Text>
                </Pressable>
            )}
            ListFooterComponent={
                <View style={styles.footer}>
                    <Button
                        title="Wszystkie przedmioty"
                        onPress={() => router.push("/items")}
                    />
                    <Button
                        title="Dodaj kolekcję"
                        onPress={() => router.push("/collections/new")}
                    />
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16, paddingBottom: 48 },
    row: {
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    name: { fontSize: 18, fontWeight: "600" },
    meta: { color: colors.textMuted },
    footer: { marginTop: 16, gap: 12 },
});
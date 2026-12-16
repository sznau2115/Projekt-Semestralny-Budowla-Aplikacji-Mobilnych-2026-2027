import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { CollectionSummary, listCollectionSummaries } from "../../db/collectionRepository";
import { listItems } from "../../db/itemRepository";
import {
    DEFAULT_QUERY,
    ItemQuery,
    SortField,
    filterAndSortItems,
} from "../../domain/itemQuery";
import { formatMinor } from "../../domain/money";
import { sumValueMinor } from "../../domain/summary";
import { Item } from "../../types";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const SORT_OPTIONS: { field: SortField; label: string }[] = [
    { field: "name", label: "Nazwa" },
    { field: "dateAcquired", label: "Data" },
    { field: "value", label: "Wartość" },
];

function Chip(props: { label: string; active: boolean; onPress: () => void }) {
    return (
        <Pressable
            onPress={props.onPress}
            style={[styles.chip, props.active && styles.chipActive]}
        >
            <Text style={props.active ? styles.chipTextActive : styles.chipText}>
                {props.label}
            </Text>
        </Pressable>
    );
}

export default function AllItemsScreen() {
    const router = useRouter();
    const [items, setItems] = useState<Item[]>([]);
    const [collections, setCollections] = useState<CollectionSummary[]>([]);
    const [query, setQuery] = useState<ItemQuery>(DEFAULT_QUERY);
    const [dateFromText, setDateFromText] = useState("");
    const [dateToText, setDateToText] = useState("");

    useFocusEffect(
        useCallback(() => {
            let active = true;
            (async () => {
                const [list, cols] = await Promise.all([
                    listItems(),
                    listCollectionSummaries(),
                ]);
                if (active) {
                    setItems(list);
                    setCollections(cols);
                }
            })();
            return () => {
                active = false;
            };
        }, []),
    );

    function update(patch: Partial<ItemQuery>) {
        setQuery((q) => ({ ...q, ...patch }));
    }

    function onSortPress(field: SortField) {
        if (query.sortField === field) {
            update({ sortDirection: query.sortDirection === "asc" ? "desc" : "asc" });
        } else {
            update({ sortField: field, sortDirection: "asc" });
        }
    }

    function onDateChange(which: "dateFrom" | "dateTo", text: string) {
        if (which === "dateFrom") setDateFromText(text);
        else setDateToText(text);
        // filtr działa dopiero, gdy wpisana jest pełna data RRRR-MM-DD
        update({ [which]: DATE_RE.test(text.trim()) ? text.trim() : null });
    }

    function onReset() {
        setQuery(DEFAULT_QUERY);
        setDateFromText("");
        setDateToText("");
    }

    const visible = useMemo(() => filterAndSortItems(items, query), [items, query]);
    const collectionName = useMemo(() => {
        const map = new Map<string, string>();
        collections.forEach((c) => map.set(c.id, c.name));
        return map;
    }, [collections]);

    const arrow = query.sortDirection === "asc" ? " ↑" : " ↓";

    return (
        <FlatList
            style={styles.screen}
            contentContainerStyle={styles.content}
            contentInsetAdjustmentBehavior="automatic"
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            data={visible}
            keyExtractor={(i) => i.id}
            ListHeaderComponent={
                <View>
                    <TextInput
                        style={styles.input}
                        value={query.search}
                        onChangeText={(t) => update({ search: t })}
                        placeholder="Szukaj po nazwie"
                        autoCorrect={false}
                    />

                    <Text style={styles.label}>Kolekcja</Text>
                    <View style={styles.chips}>
                        <Chip
                            label="Wszystkie"
                            active={query.parentId === null}
                            onPress={() => update({ parentId: null })}
                        />
                        {collections.map((c) => (
                            <Chip
                                key={c.id}
                                label={c.name}
                                active={query.parentId === c.id}
                                onPress={() => update({ parentId: c.id })}
                            />
                        ))}
                    </View>

                    <Text style={styles.label}>Data nabycia (RRRR-MM-DD)</Text>
                    <View style={styles.dates}>
                        <TextInput
                            style={[styles.input, styles.dateInput]}
                            value={dateFromText}
                            onChangeText={(t) => onDateChange("dateFrom", t)}
                            placeholder="od"
                            autoCapitalize="none"
                        />
                        <TextInput
                            style={[styles.input, styles.dateInput]}
                            value={dateToText}
                            onChangeText={(t) => onDateChange("dateTo", t)}
                            placeholder="do"
                            autoCapitalize="none"
                        />
                    </View>

                    <Text style={styles.label}>Sortuj</Text>
                    <View style={styles.chips}>
                        {SORT_OPTIONS.map((o) => (
                            <Chip
                                key={o.field}
                                label={
                                    o.label + (query.sortField === o.field ? arrow : "")
                                }
                                active={query.sortField === o.field}
                                onPress={() => onSortPress(o.field)}
                            />
                        ))}
                        <Chip label="Wyczyść" active={false} onPress={onReset} />
                    </View>

                    <Text style={styles.summary}>
                        {visible.length} z {items.length} przedm. · razem{" "}
                        {formatMinor(sumValueMinor(visible))} zł
                    </Text>
                </View>
            }
            ListEmptyComponent={<Text>Brak przedmiotów spełniających kryteria.</Text>}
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
                    <Text>
                        {formatMinor(item.valueMinor)} zł · {item.dateAcquired} ·{" "}
                        {collectionName.get(item.parentId) ?? "?"}
                    </Text>
                </Pressable>
            )}
        />
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#f0f4ff" },
    content: { padding: 16, paddingBottom: 48 },
    input: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#c7d0e8",
        borderRadius: 8,
        padding: 10,
    },
    label: { fontSize: 14, fontWeight: "600", marginTop: 12, marginBottom: 6 },
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    chip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#c7d0e8",
        backgroundColor: "#fff",
    },
    chipActive: { backgroundColor: "#2f6fed", borderColor: "#2f6fed" },
    chipText: { color: "#223" },
    chipTextActive: { color: "#fff", fontWeight: "600" },
    dates: { flexDirection: "row", gap: 8 },
    dateInput: { flex: 1 },
    summary: { fontSize: 16, fontWeight: "600", marginTop: 16, marginBottom: 8 },
    row: { paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth },
    name: { fontSize: 18, fontWeight: "600" },
});
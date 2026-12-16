import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Kolekcje" }} />
            <Stack.Screen name="collections/new" options={{ title: "Nowa kolekcja" }} />
            <Stack.Screen name="collections/[id]" options={{ title: "Kolekcja" }} />
            <Stack.Screen name="items/new" options={{ title: "Nowy przedmiot" }} />
            <Stack.Screen name="collections/edit/[id]" options={{ title: "Edytuj kolekcję" }} />
            <Stack.Screen name="items/index" options={{ title: "Wszystkie przedmioty" }} />
        </Stack>
    );
}
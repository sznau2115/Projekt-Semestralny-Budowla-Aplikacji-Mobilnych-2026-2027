import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "../theme";

export default function RootLayout() {
    return (
        <>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerStyle: { backgroundColor: colors.header },
                    headerTintColor: colors.text,
                    headerTitleStyle: { color: colors.text },
                    contentStyle: { backgroundColor: colors.background },
                }}
            >
                <Stack.Screen name="index" options={{ title: "Kolekcje" }} />
                <Stack.Screen name="collections/new" options={{ title: "Nowa kolekcja" }} />
                <Stack.Screen name="collections/[id]" options={{ title: "Kolekcja" }} />
                <Stack.Screen
                    name="collections/edit/[id]"
                    options={{ title: "Edytuj kolekcję" }}
                />
                <Stack.Screen name="items/index" options={{ title: "Wszystkie przedmioty" }} />
                <Stack.Screen name="items/new" options={{ title: "Nowy przedmiot" }} />
                <Stack.Screen name="items/[id]" options={{ title: "Edytuj przedmiot" }} />
                <Stack.Screen name="items/details/[id]" options={{ title: "Przedmiot" }} />
            </Stack>
        </>
    );
}
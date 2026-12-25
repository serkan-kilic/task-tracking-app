import { theme } from "@/theme";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout(){
    return (
        <Tabs
        screenOptions={{
            tabBarActiveTintColor: theme.colors.accent,
            tabBarInactiveTintColor: theme.colors.textMuted,
            headerShown: false,
        }}
        >
            <Tabs.Screen
            name="index"
            options={{
                title: "Görevler",
                tabBarIcon: ({color,size}) => (
                    <Ionicons name="checkbox-outline" size={size} color={color as string} />
                )
            }}
            />
            <Tabs.Screen
            name="reports"
            options={{
                title: "Raporlar",
                tabBarIcon: ({color,size}) => (
                    <Ionicons name="bar-chart-outline" size={size} color={color as string} />
                )
            }}
            />
        </Tabs>
    )
}
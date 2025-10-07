import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#FF5A5F",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          height: 60, // réduit la hauteur
          paddingBottom: 5, // petit espace pour respirer
          paddingTop: 5, // évite que ça colle trop
        },
        tabBarIcon: ({ color, size }) => {
          let icon;
          if (route.name === "(explorer)") icon = "home";
          if (route.name === "(profile)") icon = "person";
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="(explorer)" options={{ title: "Accueil" }} />
      <Tabs.Screen name="(profile)" options={{ title: "Profil" }} />
    </Tabs>
  );
}

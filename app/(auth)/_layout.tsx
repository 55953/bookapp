import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { useUser } from "../../hooks/useUser";
import GuestOnly from "../../components/auth/GuestOnly";

export default function AuthLayout() {
  const { user } = useUser();
  console.log("Current user in AuthLayout:", user);
  return (
    <GuestOnly>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
            headerShown: false,
            animation: "none",
            headerStyle: { backgroundColor: "#f8f8f8" },
            headerTintColor: "#333",
            headerTitleStyle: { fontWeight: "bold" },
        }}
      />
    </GuestOnly>
  );
}
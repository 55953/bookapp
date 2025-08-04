import { ActivityIndicator, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";
import ThemedView from "./ThemedView";


const ThemedLoader = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <ThemedView style={{ flex: 1, justifyContent: "center", alignItems: "center" }} safeArea={true}>
      <ActivityIndicator
        size="large"
        color={theme.text}
        style={{ marginTop: 20 }}
      />
    </ThemedView>
  );
}

export default ThemedLoader;
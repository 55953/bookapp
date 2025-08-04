import { StyleSheet, Text } from "react-native";
import { useUser } from "../../hooks/useUser";

import Spacer from "../../components/Spacer";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedButton from "../../components/ThemedButton";

const Profile = () => {
  const { logout, user } = useUser();
  return (
    <ThemedView style={styles.container} safe={true}>
        <ThemedText style={styles.heading} title={true}>Your Email : {user?.email}</ThemedText>
        <Spacer />
        <ThemedText>Time to start reading some books ... </ThemedText>
        <Spacer />
        <ThemedButton onPress={logout}>
          <Text style={{ color: "#f2f2f2", textAlign: "center" }}>Logout</Text>
        </ThemedButton>
        <Spacer height={20} />
    </ThemedView>
  );
}

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
});
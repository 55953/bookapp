import { Image, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import Logo from "../assets/favicon.png";
//themed component
import ThemedView from "../components/ThemedView";
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/Spacer";
import ThemedText from "../components/ThemedText";
import ThemedCard from "../components/ThemedCard";

function HomeScreen(){
    return (
        <ThemedView style={styles.container} safeArea={true}>
            <Text style={styles.title}>Access X</Text>
            <Text>Welcome to the Home Screen!</Text>
            <ThemedLogo />
            <Spacer height={20} />
            <ThemedText style={styles.title} title={true}>Explore the app and enjoy the features.</ThemedText>
            <Spacer />
            <ThemedCard style={styles.card}>
                <ThemedText>Available features:</ThemedText>
                <ThemedText>1. User Management</ThemedText>
                <ThemedText>2. Document Uploads</ThemedText>
                <Text>3. Live Tracking</Text>
                <Text>4. Notifications</Text>
                <Text>5. Settings</Text>
                <Link href="/about" style={styles.link}>
                    <ThemedText>Learn more about us</ThemedText>
                </Link>
                <Link href="/contact" style={styles.link}>
                    <ThemedText>Our contact information</ThemedText>
                </Link>
                <Link href="/login" style={styles.link}>
                    <ThemedText>Login</ThemedText>
                </Link>
                <Link href="/register" style={styles.link}>
                    <ThemedText>Register</ThemedText>
                </Link>
                <Link href="/profile" style={styles.link}>
                    <ThemedText>Profile</ThemedText>
                </Link>
            </ThemedCard>
        </ThemedView>

    );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title:{
    fontWeight: "bold",
    fontSize: 24,
    color: "#333"
  },
  img:{
    marginVertical: 20
  },
  card:{
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 16,
    marginVertical: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
    link:{
    marginTop: 5,
    color: "#1e40af",
    border: "1px solid #1e40af",
    borderRadius: 3,
    padding: 8,
    marginBottom: 5,
    textAlign: "center",
  }
});

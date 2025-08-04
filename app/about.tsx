import { Link } from "expo-router";
import { StyleSheet, View, Text, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";


const AboutScreen = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;
    return (
        <View style={[styles.container, {backgroundColor: theme.background}]}>
        <Text style={styles.title}>About Us</Text>
        <Link href="/" style={{ marginTop: 10 }}>
            <Text style={styles.link}>Back to Home</Text>
        </Link>
        <Text>Welcome to the About Screen!</Text>
        <Text style={{marginTop : 10, marginBottom: 10 }}>Learn more about our app and its features.</Text>
        <View style={styles.card}>
            <Text>Our Mission:</Text>
            <Text>To provide the best user experience.</Text>
        </View>
        </View>
    );
}

export default AboutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title:{
    fontWeight: "bold",
    fontSize: 24,
    color: "#333"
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
    marginTop: 10,
    color: "#1e40af",
    border: "1px solid #1e40af",
    borderRadius: 3,
    padding: 8,
    marginBottom: 10,
    textAlign: "center",
  }
});

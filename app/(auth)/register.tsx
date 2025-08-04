import { StyleSheet, Text, TouchableWithoutFeedback, Keyboard } from "react-native";
import { Link } from "expo-router";
import { Colors } from "../../constants/Colors";
import { useState } from "react";
import { useUser } from "../../hooks/useUser";

//themed components
import ThemedView from "../../components/ThemedView"; 
import Spacer from "../../components/Spacer";
import ThemedButton from "../../components/ThemedButton";
import ThemedText from "../../components/ThemedText";
import ThemedTextInput from "../../components/ThemedTextInput";


const Register = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const { register } = useUser();
    const handleSubmit = async() => {
      setError(null);
      try {
        await register(email, password);
        // console.log("current user", user);
      } catch (error) {
        setError(error.message);
      }
    // Handle registration logic here
    console.log("Register submitted with:", { email, password });
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText style={styles.title} title={true}>Create a New Account</ThemedText>
        <Spacer height={20} />

          {/* Themed TextInput for email and password */}
          <ThemedTextInput 
              style={{ width: "80%", marginBottom: 20 }}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              onChangeText={setEmail}
              value={email}
          />
          <ThemedTextInput 
              style={{ width: "80%", marginBottom: 20 }}
              placeholder="Password"
              secureTextEntry
              onChangeText={setPassword}
              value={password}
          />
        <Spacer height={30} />

          <ThemedButton onPress={handleSubmit}>
            <Text style={{ color: "#f2f2f2", textAlign: "center" }}>Register</Text>
          </ThemedButton>

          <Spacer height={10} />
          {error && <Text style={{ color: Colors.error, textAlign: "center" }}>{error}</Text>}

          <Link href="/login" style={{ marginTop: 10 }}>
            <ThemedText style={{ textAlign: "center" }}>Already have an account? Login here.</ThemedText>
          </Link>

      </ThemedView>
    </TouchableWithoutFeedback>
  );
}

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    color: "#333",
  },
});
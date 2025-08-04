import { StyleSheet, Text, TouchableWithoutFeedback, Keyboard, Pressable, TextInput, ActivityIndicator } from "react-native";
import { Link } from "expo-router";
import { Colors } from "../../constants/Colors";
import { useState } from "react";
import { useUser } from "../../hooks/useUser";

//themed components
import ThemedView from "../../components/ThemedView"; 
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import ThemedButton from "../../components/ThemedButton";
import ThemedTextInput from "../../components/ThemedTextInput";



const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { login } = useUser();

  const handleSubmit = async() => {
    setError(null);
    try {
      await login(email, password);
      //console.log("current user", user);
    } catch (error) {
      setError(error.message);
    }
    // Handle login logic here
    console.log("Login submitted with:", { email, password });
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title} title={true}>Login to Your account</ThemedText>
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
          <Text style={{ color: "#f2f2f2", textAlign: "center" }}>Login</Text>
        </ThemedButton>
        <Spacer height={10} />
        {error && <Text style={{ color: Colors.error, textAlign: "center" }}>{error}</Text>}
        <Link href="/register" style={{ marginTop: 10 }}>
          <ThemedText style={{ textAlign: "center" }}>Don't have an account? Register here.</ThemedText>
        </Link>

    </ThemedView>
    </TouchableWithoutFeedback>
  );
}

export default Login;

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
  btn: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 3,
    marginBottom: 20,
  },
  pressed:{
    opacity: 0.7,
  }
});
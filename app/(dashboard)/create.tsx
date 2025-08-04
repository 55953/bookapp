import { StyleSheet, TouchableWithoutFeedback, Keyboard, Text } from "react-native";
import {useBooks } from "../../hooks/useBooks";
import { useRouter } from "expo-router";
import { useState } from "react";

import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedTextInput from "../../components/ThemedTextInput";
import ThemedButton from "../../components/ThemedButton";
import Spacer from "../../components/Spacer";

const Create = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const { createBook } = useBooks();
  const router = useRouter();

  const handleSubmit = async () => {
    // Handle create logic here
    if (!title.trim() || !author.trim() || !description.trim()) {
      // alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    await createBook({ title, author, description })
      .then(() => {
        alert("Book created successfully");
        router.push("/(dashboard)/");
      })
      .catch((error) => {
        alert("Error creating book");
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
      //resert form fields
      setTitle("");
      setAuthor("");
      setDescription("");
      // redirect
      router.replace("/books");
      // resert loading state
      setLoading(false);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText title={true} style={styles.heading} >Add a New Book</ThemedText>
        <Spacer height={30} />
        
        <ThemedTextInput 
          style={[styles.input, { width: "80%", marginBottom: 20 }]}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />
        <Spacer height={10} />
        <ThemedTextInput 
          style={[styles.input, { width: "80%", marginBottom: 20 }]}
          placeholder="Author"
          value={author}
          onChangeText={setAuthor}
        />
        <Spacer height={10} />
        <ThemedTextInput 
          style={[styles.multiline, { width: "80%", marginBottom: 20 }]}
          placeholder="Book Description"
          value={description}
          onChangeText={setDescription}
          multiline={true}
        />
        <Spacer height={10} />
        
        <ThemedButton onPress={handleSubmit} disabled={loading}>
          <Text style={{ color: "#fff", textAlign: "center" }}>
            {loading ? "Saving..." : "Create Book"}
          </Text>
        </ThemedButton>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
}

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    backgroundColor: "#f9f9f9",
  },
  multiline: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    minHeight: 100,
    alignSelf: "stretch",
    marginHorizontal: 40,
    backgroundColor: "#f9f9f9",
  },
});
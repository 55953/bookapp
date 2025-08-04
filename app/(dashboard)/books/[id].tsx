import { StyleSheet, Text } from 'react-native';
import  { router, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useBooks } from '../../../hooks/useBooks';
import { Colors } from '../../../constants/Colors';


//Themed components
import ThemedText from "../../../components/ThemedText";
import ThemedButton from "../../../components/ThemedButton";
import ThemedView from "../../../components/ThemedView";
import Spacer from '../../../components/Spacer';
import ThemedCard from '../../../components/ThemedCard';
import ThemedLoader from '../../../components/ThemedLoader';


const BookDetails = () => {
    const [book, setBook] = useState(null);
    const { id } = useLocalSearchParams();
    const { fetchBookById, deleteBook } = useBooks();
    const router = useRouter();
    const handleDelete = async () => {
        if (book) {
            await deleteBook(id);
            setBook(null); // Clear book state after deletion
            router.replace('/books');// Optionally navigate back or show a success message
        }
    };

    useEffect(() => {
        async function loadBook() {
            const bookData = await fetchBookById(id);
            setBook(bookData);
        }
        loadBook();
    }, [id]);
    if (!book) {
        return (
            <ThemedView safe={true} style={styles.container}>
                <ThemedLoader/>
            </ThemedView>
        );
    }

    return (
        <ThemedView safe={true} style={styles.container}>
            <ThemedCard style={styles.card}>
                <ThemedText style={styles.title}>{book.title}</ThemedText>
                <ThemedText >Written by {book.author}</ThemedText>
                <Spacer />
                <ThemedText title={true} >Book Description</ThemedText>
                <Spacer height={10}/>
                <ThemedText>{book.description}</ThemedText>
            </ThemedCard>
            <Spacer />
            <ThemedButton style={styles.delete} onPress={handleDelete} >
                <Text style={{ color: '#ffffff', textAlign: 'center' }}>Delete Book</Text>
            </ThemedButton>
        </ThemedView>
    )
}

export default BookDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'stretch ',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },
    card:{
        margin: 20,
    },
    delete: {
        marginTop: 20,
        marginBottom: 20,
        backgroundColor: Colors.warning,
        width: '80%',
        alignSelf: 'center',
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 20,
    },
});
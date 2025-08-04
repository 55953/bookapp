import  { createContext, use, useEffect, useState } from 'react';
import  { databases, client } from '../lib/appwrite';
import { ID, Role, Permission, Query } from 'react-native-appwrite';
import { useUser } from '../hooks/useUser'; // Assuming useUser is defined in your context

const DATABASE_ID = '688ec1620020f938a83d'; // Replace with your actual database ID
const COLLECTION_ID = '688ec16b001356fbd159'; // Replace with your actual collection ID


export const BooksContext = createContext();

export function BooksProvider({ children }) {
    const [books, setBooks] = useState([]);
    const { user } = useUser(); // Assuming useUser is defined in your context

    async function fetchBooks() {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('userId', user.$id), // Filter by user ID
                ], // No queries
            );

            setBooks(response.documents);
            console.log("Fetched books:", response.documents);
        } catch (error) {
            console.error("Error fetching books:", error);
        }
    }

    async function fetchBookById(id) {
        try {
            const response = await databases.getDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            );
            if (!response) {
                throw new Error('Book not found');
            }
            return response;
        } catch (error) {
            console.error("Error fetching book by ID:", error);
            return null;
        }
    }

    async function createBook(data) {
        try {
            const newbook =  await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                { ...data, userId: user.$id },
                [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id)),
                ]// Assuming user is available from useUser context
            );
           
            if (!newbook) {
                throw new Error('Failed to create book');
            }
        } catch (error) {
            console.error("Error creating book:", error);
        }
    }

    async function deleteBook(id) {
        try {
            await databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            );
        } catch (error) {
            console.error("Error deleting book:", error);
        }
    }
    // Fetch books on initial render
    useEffect(() => {
        let unsubscribe;
        const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`;
        if (user) { // Wait for user to be available
            fetchBooks();
            unsubscribe = client.subscribe(channel, (response) => {
                const { payload, events } = response;
                if (events[0].includes('create') ) {
                    setBooks((prevBooks) => [...prevBooks, payload]);
                }
                if (events[0].includes('delete') ) {
                    setBooks((prevBooks) => prevBooks.filter((book) => book.$id !== payload.$id));
                }
            });
        } else {
            setBooks([]);
        }
        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, [user]); // Re-fetch when user changes

    return (
        <BooksContext.Provider value={{ books, setBooks, fetchBooks, fetchBookById, createBook, deleteBook }}>
            {children}
        </BooksContext.Provider>
    );
}
import { Permission, Query, Role } from "react-native-appwrite";
import { appConfig } from "../constants/config";
import { appwriteTablesDb, AppWriteID, appwriteClient } from "../lib/appwrite";
import { Book, bookStore, CreateUpdateBookDto } from "../stores/bookStore";
import { useUser } from "./useUser";
import { checkEntity } from "./useError";

export function useBooks() {
    const { books, setBooks } = bookStore();
    const { user } = useUser();

    function generateBooksTableOPtions() {
        const {
            appwrite: { databaseId, bookTableId },
        } = appConfig;
        return {
            databaseId,
            tableId: bookTableId,
            rowId: AppWriteID.unique(),
        };
    }

    async function fetchBooks() {
        try {
            checkEntity(user, "User must be logged in to create a book");

            const response = await appwriteTablesDb.listRows({
                ...generateBooksTableOPtions(),
                queries: [Query.equal("userId", user?.$id)],
            });

            setBooks(response.rows as unknown as Book[]);
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Books fetch failed");
        }
    }

    async function fetchBookById(id: string) {
        try {
            const response = await appwriteTablesDb.getRow({
                ...generateBooksTableOPtions(),
                rowId: id,
            });

            return response as unknown as Book;
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Books fetch by ID failed");
        }
    }

    async function createBook(input: CreateUpdateBookDto) {
        try {
            checkEntity(user, "User must be logged in to create a book");

            await appwriteTablesDb.createRow({
                ...generateBooksTableOPtions(),
                data: {
                    ...input,
                    userId: user.$id,
                },
                permissions: [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id)),
                ],
            });
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Book creation failed");
        }
    }
    async function deleteBook(id: string) {
        try {
            await appwriteTablesDb.deleteRow({ ...generateBooksTableOPtions(), rowId: id });
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Book deletion failed");
        }
    }

    async function updateBook(id: string, data: CreateUpdateBookDto) {
        try {
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Book deletion failed");
        }
    }

    function subscribeToBooks() {
        const {
            appwrite: { databaseId, bookTableId },
        } = appConfig;
        const channel = `databases.${databaseId}.tables.${bookTableId}.rows`;

        return appwriteClient.subscribe(channel, (response) => {
            const event = response.events[0];
            const payload = response.payload as Book;

            if (!payload) return;

            // CREATE event
            if (event.includes(".create")) {
                setBooks([...books, payload as unknown as Book]);
            }

            // UPDATE event
            if (event.includes(".update")) {
                const newBooks = books.map((book) => (book.$id === payload.$id ? payload : book));
                setBooks(newBooks);
            }

            // DELETE event
            if (event.includes(".delete")) {
                const newBooks = books.filter((book) => book.$id !== payload.$id);
                setBooks(newBooks);
            }
        });
    }

    return {
        books,
        setBooks,
        fetchBooks,
        fetchBookById,
        createBook,
        updateBook,
        deleteBook,
        subscribeToBooks,
    };
}

import { Permission, Role } from "react-native-appwrite";
import { appConfig } from "../constants/config";
import { appwriteTablesDb, AppWriteID } from "../lib/appwrite";
import { bookStore, CreateUpdateBookDto } from "../stores/bookStore";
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
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Books fetch failed");
        }
    }

    async function fetchBookById(id: string) {
        try {
        } catch (error: any) {
            console.log(error.message);
            throw new Error(error?.message ?? "Books fetch by ID failed");
        }
    }

    async function createBook(input: CreateUpdateBookDto) {
        try {
            checkEntity(user, "User must be logged in to create a book");

            const newBook = await appwriteTablesDb.createRow({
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

    return { books, setBooks, fetchBooks, fetchBookById, createBook, updateBook, deleteBook };
}

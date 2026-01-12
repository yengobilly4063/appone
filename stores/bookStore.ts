import { create } from "zustand";

export type Book = {
    $id: string;
    title: string;
    description: string;
    author: string;
    userId: string;
};

export type CreateUpdateBookDto = Partial<Book>;

type BookStore = {
    books: Book[];
    setBooks: (books: Book[]) => void;
};

export const bookStore = create<BookStore>()((set) => ({
    books: [],
    setBooks: (books) => set({ books }),
}));

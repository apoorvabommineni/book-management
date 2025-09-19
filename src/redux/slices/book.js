import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as bookApi from '../../api/bookApi';

// CRUD Thunks
export const getBooks = createAsyncThunk('books/getBooks', async () => {
  const response = await bookApi.fetchBooks();
  return response.data;
});

export const createBook = createAsyncThunk('books/createBook', async (book) => {
  const response = await bookApi.addBook(book);
  return response.data;
});

export const editBook = createAsyncThunk('books/editBook', async ({ id, book }) => {
  const response = await bookApi.updateBook(id, book);
  return response.data;
});

export const removeBook = createAsyncThunk('books/removeBook', async (id) => {
  await bookApi.deleteBook(id);
  return id;
});

const bookSlice = createSlice({
  name: 'books',
  initialState: {
    items: [],
    loading: false,
    error: null,
    search: '',
    filterGenre: 'All',
    filterStatus: 'All',
    currentPage: 1,
    itemsPerPage: 10,
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
      state.currentPage = 1;
    },
    setFilterGenre: (state, action) => {
      state.filterGenre = action.payload;
      state.currentPage = 1;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createBook.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(editBook.fulfilled, (state, action) => {
        const index = state.items.findIndex((b) => b.id === action.payload.id);
        state.items[index] = action.payload;
      })
      .addCase(removeBook.fulfilled, (state, action) => {
        state.items = state.items.filter((b) => b.id !== action.payload);
      });
  },
});

export const { setSearch, setFilterGenre, setFilterStatus, setCurrentPage } = bookSlice.actions;
export default bookSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import bookReducer from '../redux/slices/book';

export const store = configureStore({
  reducer: {
    books: bookReducer,
  },
});

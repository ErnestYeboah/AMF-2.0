import { configureStore } from "@reduxjs/toolkit";
import { csrfAPi } from "./api/authApi";
import { setupListeners } from "@reduxjs/toolkit/query";
export const store = configureStore({
  reducer: {
    [csrfAPi.reducerPath]: csrfAPi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(csrfAPi.middleware),
});

setupListeners(store.dispatch);

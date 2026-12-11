import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const BASE_URL = "http://localhost:3500";

export const csrfAPi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
  }),
  tagTypes: ["csrf"],
  endpoints(build) {
    return {
      getCsrfToken: build.query({
        query: () => "/csrf",
      }),
    };
  },
});

export const { useGetCsrfTokenQuery } = csrfAPi;

import { createSlice } from "@reduxjs/toolkit";

interface State {
  csrfToken: string;
}

const initialState: State = {
  csrfToken: "",
};

export const globalStateSlice = createSlice({
  initialState,
  name: "globalState",
  reducers: {},
});

export default globalStateSlice.reducer;
export const globalState = (state: { globalState: State }) => state.globalState;

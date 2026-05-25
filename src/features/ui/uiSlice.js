import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  isModalOpen: false,
};

const uiSlice = createSlice({
  name: "ui",

  initialState,

  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    openModal: (state) => {
      state.isModalOpen = true;
    },

    closeModal: (state) => {
      state.isModalOpen = false;
    },
  },
});

export const {
  setLoading,
  openModal,
  closeModal,
} = uiSlice.actions;

export default uiSlice.reducer;
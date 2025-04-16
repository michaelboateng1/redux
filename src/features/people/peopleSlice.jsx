import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { data } from "../../db/db";

const url = "http://localhost:5500/data";

export const getData = createAsyncThunk("people/getData", async () => {
  try {
    const resp = fetch(url);
    return (await resp).json();
  } catch (err) {
    console.log(err);
  }
});

const initialState = [];

const peopleSlice = createSlice({
  name: "people",
  initialState,
  reducers: {
    removePerson: (state, actions) => {
      const newPeople = state.filter((person) => person.id !== actions.payload);
      return newPeople;
    },
    clearAll: (state) => {
      return [];
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getData.pending, (state) => {
        console.log("pending...");
      })
      .addCase(getData.fulfilled, (state, actions) => {
        console.log("fulfilled.");
        return actions.payload;
      })
      .addCase(getData.rejected, (state) => {
        console.log("rejected.");
      });
  },
});

export const { removePerson, clearAll } = peopleSlice.actions;

export default peopleSlice.reducer;

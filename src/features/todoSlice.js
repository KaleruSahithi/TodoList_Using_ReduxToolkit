import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({

  name: "todos",

  initialState: {
    list: ["Wake up", "Study", "Practice","Sleep"]
  },

  reducers: {

    addTodo: (state, action) => {
      state.list.push(action.payload);
    },

    deleteTodo: (state, action) => {
      state.list = state.list.filter(
        (item, index) => index !== action.payload
      );
    },

    updateTodo: (state, action) => {

      state.list = state.list.map((item, index) =>

        index === action.payload.index
          ? action.payload.newValue
          : item

      );

    }

  }

});

export const {
  addTodo,
  deleteTodo,
  updateTodo
} = todoSlice.actions;

export default todoSlice.reducer;
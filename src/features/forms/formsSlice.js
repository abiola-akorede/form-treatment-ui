import { createSlice } from "@reduxjs/toolkit";

const formsSlice = createSlice({
  name: "forms",
  initialState: {
    fields: [],
  },
  reducers: {
    addField: (state, action) => {
      state.fields.push(action.payload);
    },
    removeField: (state, action) => {
      state.fields = state.fields.filter((f) => f.id !== action.payload);
    },
    updateFields: (state, action) => {
      state.fields = action.payload;
    },
  },
});

export const { addField, removeField, updateFields } = formsSlice.actions;
export default formsSlice.reducer;


// import { createSlice } from "@reduxjs/toolkit";

// const formsSlice = createSlice({
//   name: "forms",
//   initialState: { forms: [] },
//   reducers: {
//     addForm: (state, action) => {
//       state.forms.push(action.payload);
//     },
//   },
// });

// export const { addForm } = formsSlice.actions;
// export default formsSlice.reducer;


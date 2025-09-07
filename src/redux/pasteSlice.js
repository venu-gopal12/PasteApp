import { createSlice } from '@reduxjs/toolkit'
import { ToastContainer, toast } from "react-toastify";

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    pastes: localStorage.getItem('pastes') 
    ? JSON.parse(localStorage.getItem('pastes')) 
    : []
  },
  reducers: {
    addToPastes: (state,action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully");
      
    },
    updateToPastes: (state,action) => {
      const paste = action.payload;
      state.pastes = state.pastes.map((p) => (p._id === paste._id ? paste : p));
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Updated Successfully");
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("All Pastes Deleted Successfully");
      
    },
    removeFromPastes: (state, action) => {
      const _id = action.payload;
      state.pastes = state.pastes.filter((p) => p._id !== _id);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Deleted Successfully");
    },
  }
})


export const {addToPastes,
    updateToPastes,
    removeFromPastes,
    resetAllPastes} = pasteSlice.actions

export default pasteSlice.reducer
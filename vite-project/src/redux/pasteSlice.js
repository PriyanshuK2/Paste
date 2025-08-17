import js from '@eslint/js';
import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes:localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes")):[]
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state,action) => {
      const paste  = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully");
      
    },
    updateToPaste: (state,action) => {
      const paste  = action.payload;
      const index = state.pastes.findIndex((item) => item._id===paste._id);
      if(index>=0){
        state.pastes[index]=paste;
        localStorage.getItem("pastes",JSON.stringify(state.pastes));
        toast.success("Updated Successfully");
      }
    },
    resetAllPaste:(state,action) => {
      state.pastes=[]
      localStorage.removeItem("pastes");
      toast.success("Reset Successful");
    },
    removeFromPaste:(state,action) => {
      const pasteId = action.payload;
      const index = state.pastes.findIndex((item) => item._id===pasteId);
      if(index>=0){
        state.pastes.splice(index,1);
        localStorage.setItem("pastes",JSON.stringify(state.pastes));
        toast.success("Paste Deleted");
      }
    },
  },
})

export const { addToPaste, updateToPaste,resetAllPaste,removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer
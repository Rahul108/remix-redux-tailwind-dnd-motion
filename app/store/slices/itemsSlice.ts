import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Item {
  id: string;
  title: string;
  description: string;
}

interface ItemsState {
  items: Item[];
}

const initialState: ItemsState = {
  items: [
    { id: '1', title: 'Task 1', description: 'First task' },
    { id: '2', title: 'Task 2', description: 'Second task' },
    { id: '3', title: 'Task 3', description: 'Third task' },
  ],
};

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Item>) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    reorderItems: (state, action: PayloadAction<Item[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addItem, removeItem, reorderItems } = itemsSlice.actions;
export default itemsSlice.reducer;

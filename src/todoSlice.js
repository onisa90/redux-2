import { createSlice, nanoid } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: []
  },
  reducers: {
    addTodo: {
      reducer(state, action) {
        const newTodo ={
          id: nanoid()
        }
        state.items.push(action.payload)
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false
          }
        }
      }
    },
    deleteTodo(state, action) {
      state.items = state.items.filter(todo => todo.id !== action.payload)
    },
    toggleTodo(state, action) {
      const todo = state.items.find(t => t.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    editTodo(state, action) {
      const { id, newText } = action.payload
      const todo = state.items.find(t => t.id === id)
      if (todo) {
        todo.text = newText
        
      }
    }
  }
})

export const { addTodo, deleteTodo, toggleTodo, editTodo } = todoSlice.actions
export default todoSlice.reducer
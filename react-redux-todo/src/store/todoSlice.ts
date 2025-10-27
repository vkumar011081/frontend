import {TodoModel, TodoArrayModel} from '../models/redux-model.js';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialTodoState: TodoArrayModel = {
    todos: [],
    todo: {
        "userId": 0,
        "id": 0,
        "title": "",
        "completed": false
    }
}

const todoSlice = createSlice({
    name: 'todo',
    initialState: initialTodoState,
    reducers: {
        setTodos(state, action: PayloadAction<TodoModel[]>) {
            state.todos = action.payload;
        },
        setTodo(state, action: PayloadAction<TodoModel>) {
            state.todo = action.payload;
        }
    }
});

export default todoSlice;
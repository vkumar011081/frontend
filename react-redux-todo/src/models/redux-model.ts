export interface TodoModel{
    "userId": number,
    "id": number,
    "title": string,
    "completed": boolean
}

export interface TodoArrayModel {
    todos: TodoModel[] | null,
    todo: TodoModel | null  
} 

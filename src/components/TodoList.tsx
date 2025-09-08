import type { Todo } from "../App";
import TodoItem from "./TodoItem";

type Props = {
    todos: Todo[];
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
    updateTodo: (id: number, newText: string) => void;
}

export default function TodoList({ todos, toggleTodo, deleteTodo, updateTodo }: Props) {
  return (
    <div className="mb-6">
        {todos.map((todo) => (
            <TodoItem
                key={todo.id}
                todo={todo}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
                updateTodo={updateTodo}
            />
        ))}
    </div>
  )
}

import { useState } from "react";
import type { Todo } from "../App"
import {  CheckCircleIcon, CheckIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

type Props = {
    todo: Todo;
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
    updateTodo: (id: number, newText: string) => void;
};

export default function TodoItem({todo, toggleTodo, deleteTodo, updateTodo}: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(todo.text);

    const handleUpdate = () => {
        updateTodo(todo.id, text);
        setIsEditing(false);
    };
  return (
    <div className="flex items-center justify-between bg-rose-400 rounded-lg px-3 py-2 mb-2">
        {isEditing ? (
            <input
                className="flex-1 px-2 py-1 rounded border text-black"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
        ) : (
            <span
                className={`flex-1 ${
                    todo.completed ? "line-through text-gray-300" : "text-white"
                }`}
            >
                {todo.text}
            </span>
        )}
        <div className="flex gap-2">
            {isEditing ? (
                <button onClick={handleUpdate} className="hover:text-slate-500 ">
                    <CheckCircleIcon className="h-5 w-5" />
                </button>
            ) : (
                <button onClick={() => setIsEditing(true)} className=" hover:text-slate-500">
                    <PencilSquareIcon className="h-5 w-5" />
                </button>
            )}

            <button onClick={() => toggleTodo(todo.id)} className="hover:text-slate-500">
                <CheckIcon className="h-5 w-5" />
            </button>            

            <button onClick={() => deleteTodo(todo.id)} className="hover:text-slate-500">
                <TrashIcon className="h-5 w-5" />
            </button>
        </div>
    </div>
  );
}

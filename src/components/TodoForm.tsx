import { useState } from "react";

type Props = {
    addTodo: (text: string) => void;
};
export default function TodoForm({ addTodo }: Props) {
    const [text, setText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text);
        setText("");
    };
    
  return (
    <>
    <div className="mb-2">Add item to the todo list</div>
    <form onSubmit={handleSubmit} className="flex gap-2">
        <input className="text-black flex-1 px-3 py-2 rounded"
        type="text" value={text} onChange={(e) => setText(e.target.value)}/>
        <button type="submit" className="px-3 py-2 bg-rose-500 rounded hover:bg-rose-600">ADD ITEM</button>
    </form>
    </>
  );
}

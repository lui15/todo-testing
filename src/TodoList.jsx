import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <ul>
      {tasks.map((t) => (
        <TodoItem
          key={t.id}
          task={t.text}
          completed={t.completed}
          onToggle={() => onToggleTask?.(t.id)}
          onDelete={() => onDeleteTask?.(t.id)}
        />
      ))}
    </ul>
  );
}

export default function TodoItem({ task, completed, onToggle, onDelete }) {
  return (
    <li
      role="listitem"
      className={completed ? "completed" : ""}
      onClick={onToggle}
      style={{ cursor: "pointer" }}
    >
      <span>{task}</span>
      <button
        type="button"
        aria-label={`Eliminar ${task}`}
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.();
        }}
      >
        Eliminar
      </button>
    </li>
  );
}

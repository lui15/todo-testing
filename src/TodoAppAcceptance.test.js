import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "./TodoApp";

test("Permite al usuario agregar y completar tareas", () => {
  render(<TodoApp />);

  const input = screen.getByRole("textbox", { name: /nueva tarea/i });
  const button = screen.getByRole("button", { name: /agregar tarea/i });

  fireEvent.change(input, { target: { value: "Tarea importante" } });
  fireEvent.click(button);

  const task = screen.getByText(/tarea importante/i);
  expect(task).toBeInTheDocument();

  // Completar: clic sobre el li (padre)
  fireEvent.click(task.closest("[role='listitem']"));

  expect(task.closest("[role='listitem']")).toHaveClass("completed");
});

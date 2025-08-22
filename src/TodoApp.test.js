import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "./TodoApp";

test("Permite agregar una tarea a la lista", () => {
  render(<TodoApp />);
  const input = screen.getByRole("textbox", { name: /nueva tarea/i });
  const button = screen.getByRole("button", { name: /agregar tarea/i });

  fireEvent.change(input, { target: { value: "Nueva tarea" } });
  fireEvent.click(button);

  expect(screen.getByText(/nueva tarea/i)).toBeInTheDocument();
});

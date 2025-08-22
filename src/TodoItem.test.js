import { render, screen } from "@testing-library/react";
import TodoItem from "./TodoItem";

test("Muestra la tarea correctamente", () => {
  render(<TodoItem task="Aprender Jest" />);
  expect(screen.getByText(/Aprender Jest/i)).toBeInTheDocument();
});

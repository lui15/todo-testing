import { render } from "@testing-library/react";
import TodoList from "./TodoList";

test("Genera un snapshot del componente TodoList", () => {
  const tasks = [
    { id: 1, text: "Tarea 1", completed: false },
    { id: 2, text: "Tarea 2", completed: true },
  ];
  const { asFragment } = render(<TodoList tasks={tasks} />);
  expect(asFragment()).toMatchSnapshot();
});

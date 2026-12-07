// Component test: we mock the backend so only the UI is tested
import { render, screen, fireEvent } from "@testing-library/react";
import Todos from "./Todos";

beforeEach(() => {
  global.fetch = vi.fn((url, options) =>
    Promise.resolve({
      json: () =>
        Promise.resolve(options?.method === "POST" ? { id: 1, text: "Study JS" } : []),
    })
  );
});

test("adds a todo", async () => {
  render(<Todos />);
  fireEvent.change(screen.getByPlaceholderText("New todo"), {
    target: { value: "Study JS" },
  });
  fireEvent.click(screen.getByText("Add"));
  expect(await screen.findByText("Study JS")).toBeInTheDocument();
});

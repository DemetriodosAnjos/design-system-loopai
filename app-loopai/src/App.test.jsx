import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders app entry", () => {
  render(<App />);
  // procura o heading com exatamente "Vite + React"
  expect(
    screen.getByRole("heading", { name: /vite \+ react/i })
  ).toBeInTheDocument();
});

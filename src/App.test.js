import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

describe("App todo workflows", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("adds, completes, filters, and deletes a task", () => {
    render(<App />);

    const input = screen.getByPlaceholderText(/what needs to be done/i);
    fireEvent.change(input, { target: { value: "Review pull request" } });
    fireEvent.click(screen.getByRole("button", { name: /add task/i }));

    expect(screen.getByText("Review pull request")).toBeInTheDocument();

    const checkbox = screen.getByRole("checkbox", {
      name: /mark "review pull request" as complete/i,
    });
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    fireEvent.click(screen.getByRole("button", { name: /^active$/i }));
    expect(screen.queryByText("Review pull request")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^completed$/i }));
    expect(screen.getByText("Review pull request")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /delete "review pull request"/i })
    );
    expect(screen.queryByText("Review pull request")).not.toBeInTheDocument();
  });

  test("shows validation error when submitting empty task", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /add task/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/enter a task/i);
  });
});

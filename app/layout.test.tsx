import { render, screen } from "@testing-library/react";
import RootLayout from "./layout";

test("renders Layout", () => {
  render(
    <RootLayout>
      <p>Test content</p>
    </RootLayout>
  );
  expect(screen.getByText("Home")).toBeInTheDocument();
  expect(screen.getByText("Volumes")).toBeInTheDocument();
  expect(screen.getByText("Test content")).toBeInTheDocument();
  expect(screen.getByText("© 2025 My Mini Blog")).toBeInTheDocument();
});

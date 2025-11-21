import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

test("renders a Footer", () => {
  render(<Footer />);
  expect(screen.getByText(/© 2025 My Mini Blog/i)).toBeInTheDocument();
});

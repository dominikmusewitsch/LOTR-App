import { render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

test("renders a Navbar", () => {
  render(<Navbar />);
  expect(screen.getByText(/Home/i)).toBeInTheDocument();
  expect(screen.getByText(/Volumes/i)).toBeInTheDocument();
});

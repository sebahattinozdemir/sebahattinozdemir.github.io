import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

const openAt = (path) => {
  window.scrollTo = jest.fn();
  window.history.pushState({}, "", path);
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
};

const companies = () =>
  screen.getAllByRole("article").map((job) => within(job).getByText((_, el) => el.tagName === "STRONG").textContent);

test("the first page leads with Spring Boot and offers the CV file", () => {
  openAt("/");
  expect(screen.getByRole("heading", { name: "Java Spring Boot in three enterprise projects" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", "/Sebahattin_Ozdemir_CV.pdf");
});

test("the resume can be narrowed to the Spring Boot jobs", () => {
  openAt("/resume?stack=Spring%20Boot");
  expect(companies()).toEqual([
    "GE Vernova (General Electric)",
    "Sword Group, for the European Commission",
    "Ekinoks Software",
  ]);
});

test("an unknown skill in the address shows every job", () => {
  openAt("/resume?stack=COBOL");
  expect(screen.getByRole("link", { name: "All 11 jobs" })).toHaveAttribute("aria-current", "true");
});

test("the contact form accepts long domain endings and only complains about fields that were visited", async () => {
  openAt("/contact");
  const email = screen.getByLabelText("Email address");
  await userEvent.type(email, "jane@studio.agency");
  await userEvent.tab();
  expect(email).toHaveAttribute("aria-invalid", "false");
  expect(screen.queryByText("Enter your name")).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(await screen.findByText("Enter your name")).toBeInTheDocument();
  expect(screen.getByText("Write a message")).toBeInTheDocument();
});

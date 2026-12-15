import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

// The real file comes from the posts in blog/, see scripts/blog.js.
jest.mock(
  "./data/posts.json",
  () => [{ slug: "first-note", title: "First note", date: "2026-12-15", summary: "In short.", html: "<p>The whole text.</p>" }],
  { virtual: true }
);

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
  expect(screen.getByRole("heading", { name: "Java Spring Boot in four enterprise projects" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", "/Sebahattin_Ozdemir_CV.pdf");
});

test("the blog lists its posts and opens them", async () => {
  openAt("/blog");
  expect(document.title).toBe("Blog – Sebahattin Ozdemir");
  expect(screen.getByText("15 December 2026")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("link", { name: "First note" }));
  expect(await screen.findByText("The whole text.")).toBeInTheDocument();
  expect(document.title).toBe("First note – Sebahattin Ozdemir");
});

test("a post that was taken down leads to the list, any other lost address to the first page", async () => {
  const { unmount } = openAt("/blog/gone");
  expect(await screen.findByRole("heading", { name: "Blog" })).toBeInTheDocument();
  unmount();

  openAt("/works");
  expect(await screen.findByRole("heading", { name: "Java Spring Boot in four enterprise projects" })).toBeInTheDocument();
  expect(window.location.pathname).toBe("/");
});

test("the resume can be narrowed to the Spring Boot jobs", () => {
  openAt("/resume?stack=Spring%20Boot");
  expect(companies()).toEqual([
    "Allianz Türkiye",
    "GE Vernova (General Electric)",
    "Sword Group (European Commission)",
    "Ekinoks Software",
  ]);
});

test("an unknown skill in the address shows every job", () => {
  openAt("/resume?stack=COBOL");
  expect(screen.getByRole("link", { name: "All 12 jobs" })).toHaveAttribute("aria-current", "true");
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

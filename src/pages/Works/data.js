import horseRacing from "../../assets/works/horse-racing.webp";
import movieSearch from "../../assets/works/movie-search.webp";

export const projects = [
  {
    title: "Horse Racing Simulator",
    description:
      "Generates a field of horses and runs six animated rounds. Unit tests in Vitest, end-to-end tests in Cypress.",
    stack: "Vue 3, TypeScript, Pinia, GSAP, Tailwind CSS",
    image: horseRacing,
    sourceCodeLink: "https://github.com/sebahattinozdemir/horse-racing-simulation",
    demoLink: "https://astonishing-gingersnap-f1853b.netlify.app/",
  },
  {
    title: "Movie Search",
    description: "Finds films and series by title, year and type, with a details page, pagination and a dark mode.",
    stack: "React, TypeScript, Redux Toolkit, MUI",
    image: movieSearch,
    sourceCodeLink: "https://github.com/sebahattinozdemir/movie-app",
    demoLink: "https://movie-app-invent.netlify.app/",
  },
];

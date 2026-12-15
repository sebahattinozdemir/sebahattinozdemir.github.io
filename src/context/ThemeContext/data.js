import ngrx from "../../assets/ngrx.png";
import react from "../../assets/react.png";
import node from "../../assets/node.png";
import js from "../../assets/js.png";
import redux from "../../assets/redux.jpg";
import angular from "../../assets/angular.png";
import vue from "../../assets/vue.jpeg";

// `primaryColor` fills buttons and accents, `textColor` is the same hue dark enough
// to read on white, and `onPrimary` is the text color on top of `primaryColor`.
export const THEMES = {
  spring: {
    linearGradient: createLinearGradient("#4a8a34", "#101b15"),
    primaryColor: "#6db33f",
    textColor: "#3b7a1e",
    onPrimary: "#10200f",
  },
  react: {
    backgroundImage: react,
    linearGradient: createLinearGradient("#61dafb", "#222222"),
    primaryColor: "#61dafb",
    textColor: "#0a7191",
    onPrimary: "#10252c",
  },
  angular: {
    backgroundImage: angular,
    linearGradient: createLinearGradient("#0043A9", "#B42B2C"),
    primaryColor: "#B52C2D",
    textColor: "#B52C2D",
    onPrimary: "#ffffff",
  },
  vue: {
    backgroundImage: vue,
    linearGradient: createLinearGradient("#49D191", "#33475F"),
    primaryColor: "#49D191",
    textColor: "#1c7a4e",
    onPrimary: "#0f2a1d",
  },
  node: {
    backgroundImage: node,
    linearGradient: createLinearGradient("#80BD01", "#333333"),
    primaryColor: "#80BD01",
    textColor: "#4d7200",
    onPrimary: "#1b2600",
  },
  javascript: {
    backgroundImage: js,
    linearGradient: createLinearGradient("#F7E018", "#000000"),
    primaryColor: "#F7E018",
    textColor: "#766a00",
    onPrimary: "#262200",
  },
  redux: {
    backgroundImage: redux,
    linearGradient: createLinearGradient("#764ABD", "#1E1E1E"),
    primaryColor: "#764ABD",
    textColor: "#764ABD",
    onPrimary: "#ffffff",
  },
  ngrx: {
    backgroundImage: ngrx,
    linearGradient: createLinearGradient("#F80090", "#242A31"),
    primaryColor: "#d6007c",
    textColor: "#c20071",
    onPrimary: "#ffffff",
  },
};

export const DEFAULT_THEME = "spring";

function createLinearGradient(color1, color2) {
  return `linear-gradient(to bottom right, ${color1} 0%, ${color2} 100%)`;
}

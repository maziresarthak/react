import React from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

const reactElement = {
  type: "a",
  attributes: {
    href: "https://google.com",
    target: "_blank",
  },
  text: "Click me to visit google",
};

function MyApp() {
  return (
    <div>
      <h1>Custom React App</h1>
    </div>
  );
}

const AnotherElement = (
  <a href="http://google.com" target="_blank">
    Visit Google
  </a>
);

const actualreactElement = React.createElement(
  "a",
  { href: "https://google.com", target: "_blank" },
  "Click to visit goole",
);

createRoot(document.getElementById("root")).render(<App />);

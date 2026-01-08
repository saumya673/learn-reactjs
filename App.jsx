import React from "react";
import ReactDOM from "react-dom/client";

const heading = React.createElement("h1", {id: "heading"}, "Namaste React");
const jsxHeading = <h1>Namaste react</h1>;
// when we are doing React.createElement => it is nothing just an object => but when it renders on to the DOM it becomes HTML
// React.createElement => Object => HTMLElement(render)

// React Component
// Class Based Component - OLD
// Functional Component - NEW - Just a normal jsx function that returns jsx


const HeadingComponent = () => {
    return <h1>React is a functional component</h1>
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxHeading);
// it will replace whatever there in the index.html
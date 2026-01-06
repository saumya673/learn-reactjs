import React from "react";
import ReactDOM from "react-dom/client";

/* 
<div id="parent">
    <div id="child">
        <h1> This is H1</h1>
    </div>
</div>

*/



const parent = React.createElement("div", {id: 'parent'}, React.createElement("div", {id: 'child'}, [
    React.createElement("h1", {id: 'heading', key: 'h1-1'}, "This is heading tag"),
    React.createElement("h1", {id: 'heading2', key: 'h1-2'}, "This is heading tag")
]));

const root = ReactDOM.createRoot(document.getElementById("root"));
 
root.render(parent);
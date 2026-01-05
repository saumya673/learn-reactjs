/* 
<div id="parent">
    <div id="child">
        <h1> This is H1</h1>
    </div>
</div>

*/



const parent = React.createElement("div",{id:'parent'}, React.createElement("div",{id:'child'},[ React.createElement("h1", {id:'heading'}, "This is heading tag"), React.createElement("h1", {id:'heading2'}, "This is heading tag")]));

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
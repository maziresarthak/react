// customRender is a custom rendering method we create to just render/display the domElement by inserting reacElement into the mainContainer which is the root div container.
// We want to create our custom react thus we try to replicate a customRender method which react has on its own
function customRender(reactElement, mainContainer) {
  /*
  This code for creating a new DOM element is not that optimised
  const domElement = document.createElement(reactElement.type)
  domElement.innerHTML = reactElement.text
  domElement.setAttribute('href', reactElement.attributes.href)
  domElement.setAttribute('target', reactElement.attributes.target);
  mainContainer.appendChild(domElement)
  */

  const domElement = document.createElement(reactElement.type);
  domElement.innerHTML = reactElement.text;
  for (const attribute in reactElement.attributes) {
    domElement.setAttribute(attribute, reactElement.attributes[attribute]);
  }
  mainContainer.appendChild(domElement);
}

const reactElement = {
  type: "a",
  attributes: {
    href: "https://google.com",
    target: "_blank",
  },
  text: "Click me to visit google",
};

const mainContainer = document.querySelector("#root");

customRender(reactElement, mainContainer);

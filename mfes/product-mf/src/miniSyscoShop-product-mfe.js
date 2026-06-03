import React from "react";
import ReactDOM from "react-dom/client"; // ✅ import from /client
import singleSpaReact from "single-spa-react";
import Root from "./root.component";
 
const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: Root,
  renderType: "createRoot", // ✅ add this
  domElementGetter: (props) => {
    const el = props.domElement || document.getElementById("mfe-mount");
    if (!el) throw new Error("[product-mfe] mfe-mount element not found");
    return el;
  },
  errorBoundary() {
    return <div>Error loading Product MFE</div>;
  },
});
 
export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;
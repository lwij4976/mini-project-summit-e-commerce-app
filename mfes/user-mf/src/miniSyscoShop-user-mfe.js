import "regenerator-runtime/runtime";
import React from "react";
import ReactDOM from "react-dom/client";
import singleSpaReact from "single-spa-react";

import "antd/dist/reset.css";
import Root from "./root.component";

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: Root,

  errorBoundary(err) {
    console.error("User MFE crashed:", err);

    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Something went wrong.</h2>
        <p>Please refresh the page or try again later.</p>
      </div>
    );
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
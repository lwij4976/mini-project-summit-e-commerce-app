/* global System */
import { registerApplication, start } from "single-spa";

registerApplication({
  name: "@app/home",
  // eslint-disable-next-line no-restricted-properties
  app: () => System.import("@app/home"),
  activeWhen: (location) =>
    location.pathname === "/" || location.pathname.startsWith("/home"),
  customProps: () => {
    const el = document.getElementById("mfe-mount");
    console.log("[shell] home customProps — mfe-mount:", el);
    return { domElement: el };
  },
});

registerApplication({
  name: "@app/product",
  // eslint-disable-next-line no-restricted-properties
  app: () => System.import("@app/product"),
  activeWhen: (location) => location.pathname.startsWith("/products"),
  customProps: () => {
    const el = document.getElementById("mfe-mount");
    console.log("[shell] product customProps — mfe-mount:", el);
    return { domElement: el };
  },
});

registerApplication({
  name: "@app/cart",
  // eslint-disable-next-line no-restricted-properties
  app: () => System.import("@app/cart"),
  activeWhen: (location) => location.pathname.startsWith("/cart"),
  customProps: () => {
    const el = document.getElementById("mfe-mount");
    console.log("[shell] cart customProps — mfe-mount:", el);
    return { domElement: el };
  },
});

registerApplication({
  name: "@app/user",
  // eslint-disable-next-line no-restricted-properties
  app: () => System.import("@app/user"),
  activeWhen: (location) => location.pathname.startsWith("/user"),
  customProps: () => {
    const el = document.getElementById("mfe-mount");
    console.log("[shell] user customProps — mfe-mount:", el);
    return { domElement: el };
  },
});

start({ urlRerouteOnly: true });
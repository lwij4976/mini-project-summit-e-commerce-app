const path = require("path");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";
  const publicPath = isProduction ? "" : "http://localhost:3001/";

  return {
    mode: isProduction ? "production" : "development",
    devtool: isProduction ? false : "source-map",

    entry: "./src/miniSyscoShop-product-mfe.js",

    output: {
      filename: "miniSyscoShop-product-mfe.js",
      libraryTarget: "system",
      path: path.resolve(__dirname, "dist"),
      publicPath,
    },

    resolve: {
      extensions: [".js", ".jsx"],
    },

    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              presets: [
                "@babel/preset-env",
                ["@babel/preset-react", { runtime: "automatic" }],
              ],
              //plugins: ["@babel/plugin-transform-modules-systemjs"],
            },
          },
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif|ico)$/i,
          type: "asset/resource",
        },
      ],
    },

    externals: ["single-spa", "react", "react-dom", "@remix-run/router", "react-router", "react-router-dom"],

    devServer: {
      port: 3001,
      historyApiFallback: false,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },
  };
};
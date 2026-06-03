const path = require("path");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    mode: isProduction ? "production" : "development",
    devtool: isProduction ? false : "source-map",

    entry: {
      "miniSyscoShop-user-mfe": "./src/miniSyscoShop-user-mfe.js",
    },

    output: {
      filename: "[name].js",
      libraryTarget: "system",
      path: path.resolve(__dirname, "dist"),
      publicPath: "http://localhost:3003/",
      clean: true,
    },

    resolve: {
      extensions: [".js", ".jsx"],
    },

    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: "babel-loader",
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
      ],
    },

    externals: ["single-spa"],

    devServer: {
      port: 3003,
      historyApiFallback: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },
  };
};
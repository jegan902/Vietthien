module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    "next/core-web-vitals",
    "eslint:recommended",
    "airbnb",
    "airbnb/hooks",
    "prettier",
  ],
  plugins: ["prettier", "simple-import-sort"],
  rules: {
    "import/extensions": [
      "error",
      "ignorePackages",
      {
        "": "never",
        js: "never",
        jsx: "never",
        ts: "never",
        tsx: "never",
      },
    ],

    "simple-import-sort/imports": 0, // Import configuration for `eslint-plugin-simple-import-sort`
    "simple-import-sort/exports": 0, // Export configuration for `eslint-plugin-simple-import-sort`
    "react/jsx-filename-extension": 0, // Export configuration for `eslint-plugin-simple-import-sort`
    "import/prefer-default-export": "off", // Named export is easier to refactor automatically
  },
};

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    specPattern: "after/**/*.cy.js",
    supportFile: false,
    video: false,
  },
});

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    screenshotOnRunFailure: true,   // ✅ take screenshot on test failure
    video: true,                    // 🎥 record videos
    screenshotsFolder: "cypress/screenshots", // 📂 screenshots location

    setupNodeEvents(on, config) {
      // implement node event listeners here
      // e.g., on('task', {...})
    },

    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}" // test file pattern
  }
});

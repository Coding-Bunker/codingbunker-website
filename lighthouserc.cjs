module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      // `staticDistDir` serves Next's exported files directly, without Netlify's
      // extensionless-route redirect rules.
      url: ["http://localhost/", "http://localhost/events.html"],
      settings: {
        preset: "desktop",
        formFactor: "mobile",
        screenEmulation: {
          mobile: true,
          width: 412,
          height: 823,
          deviceScaleFactor: 1,
        },
        throttlingMethod: "simulate",
      },
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "categories:performance": ["warn", { minScore: 0.7 }],
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci" },
  },
}

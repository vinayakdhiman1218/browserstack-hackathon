exports.config = {
  hostname: "hub-cloud.browserstack.com",
  path: "/wd/hub",
  user: process.env.BROWSERSTACK_USERNAME || "YOUR_USERNAME",
  key: process.env.BROWSERSTACK_ACCESS_KEY || "YOUR_ACCESS_KEY",

  specs: ["./ticket-*/*.spec.js"],
  maxInstances: 1,

  capabilities: [
    {
      platformName: "Android",
      "appium:app": process.env.BROWSERSTACK_APP_ID || "YOUR_APP_ID",
      "appium:deviceName": process.env.BROWSERSTACK_DEVICE || "YOUR_DEVICE_NAME",
      "appium:platformVersion": process.env.BROWSERSTACK_OS_VERSION || "YOUR_PLATFORM_VERSION",
      "bstack:options": {
        projectName: "Encore Hackathon",
        buildName: "Encore Hackathon",
        sessionName: process.argv.find(arg => arg.endsWith(".spec.js"))?.split("/").pop() || "Encore Android",
      },
    },
  ],

  logLevel: "info",
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: { ui: "bdd", timeout: 60000 },
};

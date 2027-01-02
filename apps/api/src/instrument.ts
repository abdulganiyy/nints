// Import with `const Sentry = require("@sentry/nestjs");` if you are using CJS
import * as Sentry from "@sentry/nestjs"

Sentry.init({
  dsn: "https://772b3159800d559f28e233d91ac002ed@o4512702957551616.ingest.us.sentry.io/4512703024594944",
  // Tracing
  tracesSampleRate: 1.0, //  Capture 100% of the transactions
});
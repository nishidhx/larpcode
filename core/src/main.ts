import app from "./app.js"
import customLogger from "./lib/logger.js"


app.listen("8090", () => {
    customLogger.I("server is running on port 8090");
})


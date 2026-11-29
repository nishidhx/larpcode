import { ConsoleTransport, Logger } from "@nishidhx/logger";

const customLogger = new Logger({
    transports: [
        new ConsoleTransport()
    ]
})

export default customLogger;
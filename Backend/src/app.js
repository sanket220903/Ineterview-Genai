const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const fs = require("fs")
const path = require("path")

const app = express()
const frontendDistPath = path.resolve(__dirname, "../../Frontend/dist")
const frontendIndexPath = path.join(frontendDistPath, "index.html")
const hasFrontendBuild = fs.existsSync(frontendIndexPath)
const allowedOrigins = process.env.CORS_ORIGIN
    ?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1)
}

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors({
    origin(origin, callback) {
        if (!origin || !allowedOrigins?.length || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }

        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true
}))

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    })
})

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

if (hasFrontendBuild) {
    app.use(express.static(frontendDistPath))

    app.get(/^(?!\/api).*/, (req, res) => {
        res.sendFile(frontendIndexPath)
    })
}


module.exports = app

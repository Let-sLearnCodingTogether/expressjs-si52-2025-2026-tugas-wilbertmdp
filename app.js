import express from "express"
import database from "./config/database.js"
import api from "./routes/api.js"
import passport from "passport"
import "./config/passport.js"

const app = express()
app.use(express.json())
app.use(passport.initialize())

app.use("/api", api)

app.listen(3000, () => {
    database()
    console.log(`aplikasi berjalan di https://localhost:3000`)
})

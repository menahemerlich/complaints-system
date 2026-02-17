import express from 'express'
import cors from 'cors'
import { connect } from './db/connected.js'
import 'dotenv/config'

const app = express()

app.use(cors())
app.use(express.json())

app.post("/api/complaints", async (req, res) => {
    const { category, message } = req.body
    if (category && message) {
        const db = await connect()
        const newComplaints = await db.collection("complaints").insertOne({ "category": category, "message": message, createdAt: new Date().toLocaleString() })
        res.json({ status: "התלונה נשלחה בהצלחה", complaint: newComplaints })
    } else {
        res.json({ status: "חסרים פרטים בתלונה" })
    }
})

app.post("/api/admin/login", (req, res) => {
    const { password } = req.body
    if (password === process.env.ADMIN_PASSWORD) {
        res.status(200).json({ status: true, message: "האימות הצליח" })
    } else {
        res.status(401).json({ status: false, message: "האימות נכשל" })
    }
})

app.listen(3000, () => {
    console.log('server runing...');
})
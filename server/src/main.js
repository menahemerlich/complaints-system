import express from 'express'
import cors from 'cors'
import { connect } from './db/connected.js'
import 'dotenv/config'
import { nanoid } from 'nanoid'
import { readFile, writeFile } from './db/functions.js'

const app = express()
const fileName = "src/db/complaints.json"

app.use(cors())
app.use(express.json())

app.post("/api/complaints", async (req, res) => {
    const { category, message } = req.body
    if (category && message) {
        //עברתי לקובץ
        const newComplaints = {
            id: nanoid(7),
            category: category,
            message: message,
            createdAt: new Date().toLocaleString()
        }
        const data = await readFile(fileName)
        data.push(newComplaints)
        await writeFile(fileName, data)
        //זה החיבור למונגו שלא עובד לי כרגע
        // const db = await connect()
        // const newComplaints = await db.collection("complaints").insertOne({ "category": category, "message": message, createdAt: new Date().toLocaleString() })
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

app.get("/api/complaints", async (req, res) => {
    const data = await readFile(fileName)
    if (data.length > 0) {
        res.status(200).json({status: true, message:data})
    } else {
        res.status(200).json({status: true, message:"😉 אין תלונות"})

    }
})

app.listen(3000, () => {
    console.log('server runing...');
})
const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const path = require('path')
const connectDB = require('./config/db')

dotenv.config()
connectDB()

const app = express()

// 🔥 MUHIM: base64 uchun limit
app.use(express.json({ limit: '15mb' }))
app.use(express.urlencoded({ extended: true, limit: '15mb' }))

app.use(cors())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Routes
const employeeRoutes = require('./routes/employeeRoutes')
app.use('/api/employees', employeeRoutes)

const projectRoutes = require('./routes/projectRoutes')
app.use('/api/projects', projectRoutes)

const adminRoutes = require('./routes/adminRoutes')
app.use('/api/admins', adminRoutes)

const contactRoutes = require('./routes/contactRoutes')
app.use('/api/contacts', contactRoutes)

// Start server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
	console.log(`🚀 Server ${PORT}-portda ishga tushdi`)
})

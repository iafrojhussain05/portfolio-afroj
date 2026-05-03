import express from 'express'
import cors from 'cors'
import { writeFileSync, readFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import TelegramBot from 'node-telegram-bot-api'
import nodemailer from 'nodemailer'
import config from './config.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = 3001

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage
const messagesFile = join(__dirname, 'messages.json')

// Load existing messages
let messages = []
if (existsSync(messagesFile)) {
  try {
    const data = readFileSync(messagesFile, 'utf-8')
    messages = JSON.parse(data)
  } catch (e) {
    messages = []
  }
}

const saveMessages = () => {
  writeFileSync(messagesFile, JSON.stringify(messages, null, 2))
}

// Initialize Telegram Bot (if configured)
let telegramBot = null
try {
  if (config.telegram && config.telegram.botToken && config.telegram.botToken !== 'YOUR_TELEGRAM_BOT_TOKEN') {
    telegramBot = new TelegramBot(config.telegram.botToken)
    console.log('✅ Telegram Bot connected!')
  }
} catch (e) {
  console.log('⚠️ Telegram not configured (set your bot token in server/config.js)')
}

// Initialize Email Transporter (if configured)
let emailTransporter = null
try {
  if (config.email && config.email.user && config.email.pass && config.email.pass !== 'your_app_password') {
    emailTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.email.user,
        pass: config.email.pass
      }
    })
    console.log('✅ Email notifications enabled!')
  }
} catch (e) {
  console.log('⚠️ Email not configured (set your email in server/config.js)')
}

// Send Telegram message
const sendTelegramMessage = async (name, email, message) => {
  if (!telegramBot || !config.telegram.chatId) return
  
  const text = `
🔔 *New Contact Form Submission*

*Name:* ${name}
*Email:* ${email}
*Message:*
${message}
`
  try {
    await telegramBot.sendMessage(config.telegram.chatId, text, { parse_mode: 'Markdown' })
    console.log('✅ Telegram message sent!')
  } catch (e) {
    console.log('❌ Telegram error:', e.message)
  }
}

// Send Email notification
const sendEmailNotification = async (name, email, message) => {
  if (!emailTransporter) return
  
  const mailOptions = {
    from: config.email.user,
    to: config.email.user,
    subject: `Portfolio Contact: ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  }
  
  try {
    await emailTransporter.sendMail(mailOptions)
    console.log('✅ Email notification sent!')
  } catch (e) {
    console.log('❌ Email error:', e.message)
  }
}

// POST endpoint - contact form
app.post('/api/contact', async (req, res) => {
  const { name, email, message: messageText } = req.body
  
  // Validation
  if (!name || !email || !messageText) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required' 
    })
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email format' 
    })
  }
  
  // Save message
  const newMessage = {
    id: Date.now(),
    name,
    email,
    message: messageText,
    timestamp: new Date().toISOString()
  }
  
  messages.push(newMessage)
  saveMessages()
  
  console.log('📬 New message received:', { name, email })
  
  // Send notifications (async - don't wait)
  sendTelegramMessage(name, email, messageText)
  sendEmailNotification(name, email, messageText)
  
  res.json({ 
    success: true, 
    message: 'Message sent successfully!',
    data: newMessage
  })
})

// GET - all messages
app.get('/api/messages', (req, res) => {
  res.json(messages)
})

// GET - health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    telegram: telegramBot ? 'configured' : 'not configured',
    email: emailTransporter ? 'configured' : 'not configured'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Backend server running on http://localhost:${PORT}`)
  console.log(`📧 Contact API: http://localhost:${PORT}/api/contact`)
  console.log('\n⚙️ To enable notifications, edit: server/config.js')
})

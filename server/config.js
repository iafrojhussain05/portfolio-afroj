export default {
  // Telegram Bot Configuration
  // To get your bot token:
  // 1. Open @BotFather on Telegram
  // 2. Send /newbot command
  // 3. Follow instructions and get the token
  telegram: {
    botToken: 'YOUR_TELEGRAM_BOT_TOKEN', // Replace with your bot token
    chatId: 'YOUR_TELEGRAM_CHAT_ID'    // Replace with your chat ID
  },
  
  // Email Configuration (using Gmail SMTP)
  email: {
    user: 'your.email@gmail.com',      // Your Gmail address
    pass: 'your_app_password'         // Google App Password (not your login password)
  },
  
  // Whitelist of allowed origins (for CORS)
  allowedOrigins: [
    'http://localhost:5173',
    'http://localhost:3000'
  ]
}

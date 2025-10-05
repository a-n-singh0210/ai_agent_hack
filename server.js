// server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend server is working!' });
});

// Hugging Face API route
app.post('/api/generate-upsell', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    console.log('Received prompt:', prompt);
    
    // If no Hugging Face API key, return mock response
    if (!process.env.HUGGINGFACE_API_KEY) {
      const mockResponses = [
        "Upgrade to our Premium plan for unlimited storage and advanced AI features!",
        "Get 2x more storage and priority support with our Business plan!",
        "Unlock powerful analytics and team collaboration features with an upgrade!"
      ];
      const randomMessage = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      return res.json({ success: true, message: randomMessage });
    }
    
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/google/flan-t5-small",
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        },
      }
    );
    
    res.json({ success: true, message: response.data[0]?.generated_text });
  } catch (error) {
    console.error('Hugging Face API error:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false, 
      message: "Upgrade to unlock more features and increased storage!" 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
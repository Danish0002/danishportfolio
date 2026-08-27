import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || '*';

// CORS configuration
app.use(
  cors({
    origin: FRONTEND_URL === '*' ? '*' : FRONTEND_URL.split(',').map((url) => url.trim()),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoints (used by Render & uptime monitors)
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    service: 'Portfolio Backend API',
    message: 'Backend server is running smoothly on Render!',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// LeetCode GraphQL Proxy Endpoint
const handleLeetCodeRequest = async (req, res) => {
  try {
    const { username, query, variables, operationName } = req.body;

    let payload;

    if (query) {
      // Direct GraphQL query
      payload = {
        query,
        variables: variables || {},
        operationName: operationName || undefined,
      };
    } else if (username) {
      // Default userProfileCalendar query
      payload = {
        operationName: 'userProfileCalendar',
        variables: { username },
        query: `
          query userProfileCalendar($username: String!) {
            matchedUser(username: $username) {
              userCalendar {
                activeYears
                submissionCalendar
              }
            }
          }
        `,
      };
    } else {
      return res.status(400).json({ error: 'Please provide either a "username" or a GraphQL "query".' });
    }

    const response = await axios.post('https://leetcode.com/graphql', payload, {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Referer: 'https://leetcode.com',
      },
      timeout: 10000,
    });

    return res.status(200).json(response.data);
  } catch (error) {
    console.error('LeetCode Proxy Error:', error.message);
    const statusCode = error.response?.status || 500;
    return res.status(statusCode).json({
      error: 'Failed to fetch data from LeetCode',
      details: error.message,
    });
  }
};

app.post('/leetcode', handleLeetCodeRequest);
app.post('/api/leetcode', handleLeetCodeRequest);

// Quick GET endpoint for user profile summary
app.get('/leetcode/:username', async (req, res) => {
  const { username } = req.params;

  try {
    const payload = {
      operationName: 'getUserProfile',
      variables: { username },
      query: `
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            username
            submitStats: submitStatsGlobal {
              acSubmissionNum {
                difficulty
                count
                submissions
              }
            }
            profile {
              ranking
              userAvatar
              realName
            }
          }
        }
      `,
    };

    const response = await axios.post('https://leetcode.com/graphql', payload, {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Referer: 'https://leetcode.com',
      },
      timeout: 10000,
    });

    res.status(200).json(response.data);
  } catch (error) {
    console.error('Error in GET /leetcode/:username:', error.message);
    res.status(500).json({ error: 'Failed to fetch user profile', details: error.message });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio backend server running on port ${PORT}`);
});

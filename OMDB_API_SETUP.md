# OMDB API Setup Instructions

This project uses the OMDB (Open Movie Database) API to fetch real movie data.

## Getting Your API Key

1. Visit [OMDB API](https://www.omdbapi.com/apikey.aspx)
2. Choose the **FREE** plan (1,000 requests per day)
3. Enter your email address
4. Check your email and click the activation link
5. Copy your API key

## Setting Up the API Key

1. Create a `.env` file in the root directory of your project (same level as `package.json`)
2. Add your API key to the `.env` file:

```
REACT_APP_OMDB_API_KEY=your_api_key_here
```

Replace ` 7fee0429` with your actual API key from OMDB.

**Important:** 
- Do NOT commit the `.env` file to version control
- The `.env` file is already in `.gitignore`
- Restart your development server after adding the API key

## Example `.env` file:

```
REACT_APP_OMDB_API_KEY=abc123xyz
```

## Running the Application

1. Make sure your `.env` file exists with your API key
2. Start the development server:
   ```bash
   npm start
   ```
3. If the API key is not configured, the app will fall back to mock data

## Features Using OMDB API

- **Homepage**: Fetches real movies for:
  - Hits from previous weeks
  - Premiering this week
  - Experience in 3D movies

- **Movies Page** (`/movies`):
  - Search for any movie
  - View popular movies
  - Browse movie listings with real data

## API Limits

- Free tier: 1,000 requests per day
- The app caches data to minimize API calls
- If you exceed the limit, the app will show mock data

## Troubleshooting

### Movies not loading?
1. Check that your `.env` file exists in the root directory
2. Verify your API key is correct
3. Make sure you've restarted the development server after adding the key
4. Check the browser console for error messages
5. Verify your API key hasn't exceeded the daily limit

### API Key Not Working?
- Make sure the key is exactly as provided by OMDB
- Check that you've activated the key via email
- Try the key in a browser: `https://www.omdbapi.com/?apikey=YOUR_KEY&t=Inception`

## Need Help?

Visit the [OMDB API Documentation](http://www.omdbapi.com/) for more information.


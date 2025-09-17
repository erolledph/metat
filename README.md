# MetaScrape API

A simple Netlify function API for scraping website metadata using the URL Meta API.

## Deployment

1. Connect your repository to Netlify
2. Deploy the site - Netlify will automatically detect the functions

## API Usage

### Endpoint
```
GET https://yourdomain.com/.netlify/functions/metascrape?url=example.com
```

### Parameters
- `url` (required): The website URL to scrape metadata from

### Example Request
```bash
curl "https://yourdomain.com/metascrape?url=github.com"
```

### Example Response

**Success Response (200):**
```json
{
  "success": true,
  "url": "https://github.com",
  "meta": {
    "site": {
      "name": "GitHub",
      "favicon": "https://github.githubassets.com/favicons/favicon.svg",
      "twitter": "https://twitter.com/github"
    },
    "image": "https://github.githubassets.com/images/modules/site/social-cards/github-social.png",
    "title": "GitHub: Let's build from here",
    "description": "GitHub is where over 100 million developers shape the future of software, together."
  }
}
```

**Error Response (400):**
```json
{
  "error": "Missing URL parameter",
  "message": "Please provide a URL parameter"
}
```

**Error Response (400):**
```json
{
  "error": "Invalid URL",
  "message": "Please provide a valid URL"
}
```

**Error Response (500):**
```json
{
  "error": "Internal server error",
  "message": "An error occurred while processing your request"
}
```

## Response Format

### Success Response
- `success`: Boolean indicating successful operation
- `url`: The processed URL that was scraped
- `meta`: Object containing the scraped metadata

### Meta Object Properties
The `meta` object may contain the following properties (depending on what's available on the target website):

- `site.name`: Website name
- `site.favicon`: Favicon URL
- `site.twitter`: Twitter profile URL
- `image`: Social media image URL
- `title`: Page title
- `description`: Page description

### Error Response
- `error`: Error type/category
- `message`: Human-readable error description

## Features

- ✅ CORS enabled for browser requests
- ✅ URL validation and auto-prefixing with https://
- ✅ Comprehensive error handling
- ✅ Clean JSON responses
- ✅ Rate limiting handled by URL Meta API

## Local Development

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Install dependencies:
```bash
npm install
```

3. Start local development server:
```bash
npm run dev
```

The function will be available at `http://localhost:8888/metascrape`

## Notes

- The API uses the URL Meta API service with a free tier (500 requests/month)
- URLs are automatically prefixed with `https://` if no protocol is provided
- All responses include CORS headers for browser compatibility

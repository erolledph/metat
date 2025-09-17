exports.handler = async (event, context) => {
  // Set CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  // Only allow GET requests
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({
        error: 'Method not allowed',
        message: 'Only GET requests are supported'
      })
    };
  }

  try {
    // Get URL from query parameters
    const url = event.queryStringParameters?.url;
    
    if (!url) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: 'Missing URL parameter',
          message: 'Please provide a URL parameter'
        })
      };
    }

    // Validate and process URL
    let processedUrl = url.trim();
    if (!processedUrl.startsWith('http://') && !processedUrl.startsWith('https://')) {
      processedUrl = 'https://' + processedUrl;
    }

    // Validate URL format
    try {
      new URL(processedUrl);
    } catch {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: 'Invalid URL',
          message: 'Please provide a valid URL'
        })
      };
    }

    // Make request to URL Meta API
    const encodedUrl = encodeURIComponent(processedUrl);
    const apiResponse = await fetch(`https://api.urlmeta.org/meta?url=${encodedUrl}`, {
      method: 'GET',
      headers: {
        'Authorization': 'Basic ZXJvbGxlZHBoQGdtYWlsLmNvbTo1TE9aMGVDNm5XVzlLaDY3VHpZdw==',
        'Content-Type': 'application/json',
      },
    });

    if (!apiResponse.ok) {
      return {
        statusCode: apiResponse.status,
        headers,
        body: JSON.stringify({
          error: 'API request failed',
          message: `Failed to fetch metadata: ${apiResponse.status} ${apiResponse.statusText}`
        })
      };
    }

    const data = await apiResponse.json();

    // Check if the API returned success
    if (data.result?.status !== 'OK') {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: 'Scraping failed',
          message: 'Failed to scrape the URL metadata'
        })
      };
    }

    // Return successful response
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        url: processedUrl,
        meta: data.meta
      })
    };

  } catch (error) {
    console.error('Error in metascrape function:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Internal server error',
        message: 'An error occurred while processing your request'
      })
    };
  }
};
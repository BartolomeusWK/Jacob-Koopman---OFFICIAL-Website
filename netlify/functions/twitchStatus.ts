import { Handler } from '@netlify/functions';

let appAccessToken: string | null = null;
let tokenExpiresAt: number = 0;

async function getTwitchToken(): Promise<string | null> {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  
  if (!clientId || !clientSecret) {
    console.warn('Missing TWITCH_CLIENT_ID or TWITCH_CLIENT_SECRET');
    return null;
  }

  if (appAccessToken && Date.now() < tokenExpiresAt) {
    return appAccessToken;
  }

  try {
    const response = await fetch('https://id.twitch.tv/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'client_credentials'
      })
    });

    const data = await response.json();
    if (data.access_token) {
      appAccessToken = data.access_token;
      // expire 5 mins before actual expiration
      tokenExpiresAt = Date.now() + (data.expires_in - 300) * 1000;
      return appAccessToken;
    }
  } catch (error) {
    console.error('Failed to get Twitch token:', error);
  }
  return null;
}

export const handler: Handler = async (event, context) => {
  const username = process.env.TWITCH_USERNAME || 'jacobkoopman';
  const clientId = process.env.TWITCH_CLIENT_ID;
  const token = await getTwitchToken();

  let isLive = false;
  let streamData: any = null;

  if (token && clientId) {
    try {
      const url = new URL('https://api.twitch.tv/helix/streams');
      url.searchParams.append('user_login', username);

      const response = await fetch(url.toString(), {
        headers: {
          'Client-ID': clientId,
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.data && data.data.length > 0) {
          isLive = true;
          streamData = data.data[0];
        }
      }
    } catch (error) {
      console.error('Error polling Twitch status:', error);
    }
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      isLive,
      stream: isLive ? {
        title: streamData?.title,
        game_name: streamData?.game_name,
        viewer_count: streamData?.viewer_count,
        thumbnail_url: streamData?.thumbnail_url
      } : null,
      username: username
    })
  };
};

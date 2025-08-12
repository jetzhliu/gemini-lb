/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env, _ctx): Promise<Response> {
    const apiKeys = env.GEMINI_API_KEY.split(',')
      .map((key) => key.trim())
      .filter((key) => key);
    const AUTH_KEY = env.AUTH_KEY;
    const url = new URL(request.url);
    if (url.pathname.startsWith('/v1beta')) {
      const inputAuthKey = request.headers.get('x-goog-api-key') || url.searchParams.get('key');
      url.searchParams.delete('key')
      if (apiKeys.length > 0 && AUTH_KEY === inputAuthKey) {
        const randomIndex = Math.floor(Math.random() * apiKeys.length);
        const apiKey = apiKeys[randomIndex];
        const targetUrl = `https://generativelanguage.googleapis.com${url.pathname}${url.search}`;
        const newHeader = new Headers(request.headers);
        newHeader.set('x-goog-api-key', apiKey);
        const newRequest = new Request(targetUrl, {
          method: request.method,
          headers: newHeader,
          body: request.body,
          redirect: 'follow',
        });
        try {
          return fetch(newRequest);
        } catch (error) {
          return new Response('请求失败', { status: 500 });
        }
      } else {
        return invalidResponse();
      }
    }

    return new Response('Hello World!');
  },
} satisfies ExportedHandler<Env>;

function invalidResponse() {
  return new Response(
    JSON.stringify({
      error: {
        code: 400,
        message: 'API key not valid. Please pass a valid API key.',
        status: 'INVALID_ARGUMENT',
        details: [
          {
            '@type': 'type.googleapis.com/google.rpc.ErrorInfo',
            reason: 'API_KEY_INVALID',
            domain: 'googleapis.com',
            metadata: {
              service: 'generativelanguage.googleapis.com',
            },
          },
          {
            '@type': 'type.googleapis.com/google.rpc.LocalizedMessage',
            locale: 'en-US',
            message: 'API key not valid. Please pass a valid API key.',
          },
        ],
      },
    }),
    {
      status: 400,
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
    }
  );
}

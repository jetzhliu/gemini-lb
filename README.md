# Gemini Load Balancer

A Cloudflare Worker that acts as a load balancer for the Gemini API, supporting multiple API keys with random selection.

## Features

- Load balancing across multiple Gemini API keys
- Random API key selection for distributing requests
- Proxy for all Gemini API endpoints
- Dedicated `/models` endpoint for listing available models

## Setup

### Environment Variables

- `GEMINI_API_KEY`: Comma-separated list of Gemini API keys
- `AUTH_KEY`: Authentication key for local requests (optional, can be any value to prevent unauthorized usage)

### Deployment

Go to [cloudflare page](https://dash.cloudflare.com/) to deploy.

## Usage

### Endpoints

1. **Gemini API Proxy**: 
   - All requests to `/v1beta/*` are forwarded to the corresponding Gemini API endpoint
   - Example: `POST /v1beta/models/gemini-pro:generateContent`

## Development

1. Clone the repository
2. Install dependencies: `pnpm install`
3. Run tests: `pnpm test`
4. Start development server: `pnpm start`
5. Deploy: `pnpm deploy`
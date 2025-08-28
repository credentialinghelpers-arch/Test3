// vercel.json (for Vercel deployment config)
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "OPENAI_API_KEY": "@openai_api_key",
    "SUPABASE_URL": "@supabase_url",
    "SUPABASE_ANON_KEY": "@supabase_anon_key"
  },
  "rewrites": [
    { "source": "/api/:path*", "destination": "/api/:path*" }
  ]
}

/*
Steps to deploy with this setup:

1. Create .env file or use Vercel Dashboard for env variables:
   OPENAI_API_KEY=your_openai_api_key
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key

2. Install Vercel CLI:
   npm install -g vercel

3. Login:
   vercel login

4. Deploy:
   vercel

5. For production after updates:
   vercel --prod

6. Vercel will automatically use this vercel.json to configure the build and environment.
*/

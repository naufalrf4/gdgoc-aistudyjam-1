# Maintenance

## Demo Project Status
This project is designed for educational purposes. 

## Extending the Project
To move from "Demo" to "Production":
1. **Enable Real Providers:**
   - Obtain API Keys for OpenAI, Gemini, or DeepSeek.
   - Add keys to `.env.local`.
   - Update the placeholder files in `src/lib/chat/providers/` with real API calls using the respective SDKs or fetch.

2. **Add Persistence:**
   - Integrate a database (PostgreSQL/Prisma) to save `messages`.
   - Add `conversationId` to the data model.

3. **Add Auth:**
   - Integrate NextAuth.js / Clerk.
   - Protect `/api/chat` route.

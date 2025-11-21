<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1Il8FiuxkSi3z9qDOZH2I80ePgbNPkiZq

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Security Considerations

*   **JWT Secret (`JWT_SECRET`):** Ensure this is a strong, randomly generated string of significant length. Never commit this to version control. Store it securely in your environment variables.
*   **JWT Expiration (`JWT_EXPIRE`):** Set an appropriate expiration time for your JWTs. Shorter lifespans enhance security by reducing the window for token compromise, but may require a refresh token strategy for better user experience.

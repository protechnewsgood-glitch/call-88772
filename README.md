# Vercel bot blocking + redirect

- Requests with User-Agent strings matching the known bot/crawler patterns in `api/redirect.js` receive an empty `403 Forbidden` response.
- Other requests receive an immediate HTTP 307 redirect to:
  https://book.foodmonsterr.com/Bola671/

## Deploy
1. Upload the contents of this folder to the root of a GitHub repository.
2. Import that repository into Vercel.
3. Deploy with the default settings.
4. Test the deployed URL in a normal browser and with a known crawler User-Agent.

## Important limitations
- This is User-Agent filtering, not reliable human verification. A bot can disguise its User-Agent, and a browser can use a string that matches a bot pattern.
- It cannot block every automated or fake visit. Stronger bot protection requires rate limits, IP/reputation signals, and/or a dedicated bot-management service.
- Known social preview crawlers (including Facebook/Meta) are intentionally blocked by this configuration, so social link previews may not be generated.
- The 307 redirect is server-side and fast; blocked requests receive an empty 403 response.

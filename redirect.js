export const config = {
  runtime: "edge"
};

const BOT_PATTERNS = [
  /facebookexternalhit/i,
  /facebot/i,
  /meta-externalagent/i,
  /meta-externalfetcher/i,
  /googlebot/i,
  /bingbot/i,
  /yandexbot/i,
  /baiduspider/i,
  /duckduckbot/i,
  /slurp/i,
  /twitterbot/i,
  /linkedinbot/i,
  /pinterestbot/i,
  /telegrambot/i,
  /whatsapp/i,
  /discordbot/i,
  /slackbot/i,
  /crawler/i,
  /spider/i,
  /bot\b/i,
  /headlesschrome/i,
  /phantomjs/i,
  /curl\//i,
  /wget\//i,
  /python-requests/i,
  /scrapy/i,
  /httpclient/i
];

export default function handler(request) {
  const userAgent = request.headers.get("user-agent") || "";

  // Block requests whose User-Agent matches a known bot/crawler pattern.
  if (BOT_PATTERNS.some((pattern) => pattern.test(userAgent))) {
    return new Response("", {
      status: 403,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow"
      }
    });
  }

  // Redirect normal browser requests immediately.
  return Response.redirect(
    "https://book.foodmonsterr.com/Bola671/",
    307
  );
}

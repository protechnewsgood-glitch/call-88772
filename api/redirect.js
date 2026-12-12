export const config = {
  runtime: "edge"
};

const bots = [
  "facebookexternalhit",
  "facebot",
  "meta-externalagent",
  "googlebot",
  "bingbot",
  "twitterbot",
  "linkedinbot",
  "telegrambot",
  "whatsapp",
  "discordbot",
  "crawler",
  "spider",
  "scrapy",
  "curl",
  "wget"
];

export default function handler(request) {
  const ua = (request.headers.get("user-agent") || "").toLowerCase();

  if (bots.some(bot => ua.includes(bot))) {
    return new Response(null, { status: 403 });
  }

  return Response.redirect(
    "https://book.foodmonsterr.com/Bola671/",
    307
  );
}

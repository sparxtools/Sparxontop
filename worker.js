export default {
  fetch() {
    return new Response('print("Hello from my Cloudflare Worker!")', {
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
};

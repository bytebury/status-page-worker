/**
 * Bytebury Monitors — Custom Status Page Worker
 *
 * Proxies your custom domain (e.g. status.yourdomain.com) to bytebury.com,
 * forwarding the incoming hostname via X-Bytebury-Status-Host so Bytebury
 * renders your themed status page, /badge.svg, and /status.json.
 */
export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const upstream = new URL(incoming.pathname + incoming.search, "https://bytebury.com");

    const headers = new Headers(request.headers);
    headers.set("X-Bytebury-Status-Host", incoming.hostname);
    headers.set("X-Forwarded-Host", incoming.hostname);
    headers.delete("host");

    const response = await fetch(upstream.toString(), {
      method: request.method,
      headers,
      redirect: "manual",
    });

    const outHeaders = new Headers(response.headers);
    outHeaders.delete("set-cookie");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: outHeaders,
    });
  },
};

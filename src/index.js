export default {
  async fetch(request) {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");

    return new Response(
      `授权成功！请复制 code：${code}\nstate=${state}`,
      {
        headers: { 
          "Content-Type": "text/plain; charset=utf-8" 
        }
      }
    );
  }
};

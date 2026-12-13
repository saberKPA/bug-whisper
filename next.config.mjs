/** @type {import('next').NextConfig} */

// "/" has no page of its own: send visitors to /en or /es.
// A saved choice (saber-lang cookie) wins, then the browser's language.
const toLang = (lang, has) => ({ source: "/", destination: `/${lang}`, permanent: false, has });

const nextConfig = {
  async redirects() {
    return [
      toLang("es", [{ type: "cookie", key: "saber-lang", value: "es" }]),
      toLang("en", [{ type: "cookie", key: "saber-lang", value: "en" }]),
      toLang("es", [{ type: "header", key: "accept-language", value: "es.*" }]),
      toLang("en"),
    ];
  },
};

export default nextConfig;

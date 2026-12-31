(function () {
  // Preserve backward compatibility for explicit ?lang=zh / ?lang=en links
  // without auto-redirecting crawlers or standard canonical URLs.
  try {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    var path = window.location.pathname || "/";
    var isZhPath = path === "/zh" || path.indexOf("/zh/") === 0;
    if (q === "zh" && !isZhPath) {
      var file = path.split("/").pop() || "";
      window.location.replace("/zh/" + (file === "index.html" ? "" : file));
    } else if (q === "en" && isZhPath) {
      var enFile = path.replace(/^\/zh\/?/, "");
      window.location.replace("/" + (enFile === "index.html" ? "" : enFile));
    }
  } catch (_) {}
})();

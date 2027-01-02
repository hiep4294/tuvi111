const CACHE = "tuvi-battu-web-v2.38-bridge-lich48-lazy-enginejs-tuongphan";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./goi-trang.css?v=1.0.260073851",
  "./goi-trang.js?v=1.0.175714844",
  "./goi-bo-may.js?v=1.0.77657256",
  "./giao-dien.js?v=1.0.71573027",
  "./thien-van.js?v=1.0.266446835",
  "./sao-troi.js?v=1.0.249832549",
  "./bau-troi.js?v=1.0.230998309",
  "./la-so-3d.js?v=1.0.111198766",
  "./cach-cuc-250.js?v=1.0.111967886",
  "./tra-sao.js?v=1.0.75085804",
  "./voc-dang.js?v=1.0.19612393",
  "./gio-sinh-chi-tiet.js?v=1.0.103050523",
  "./gio-sinh.js?v=1.0.40036711",
  "./sao-luu.js?v=1.0.180049269",
  "./luc-nham.js?v=1.0.44383433",
  "./ky-mon.js?v=1.0.117954500",
  "./phuong-phap-khac.js?v=1.0.79710722",
  "./kinh-dich-hao.js?v=1.0.16482237",
  "./kinh-dich-thoan.js?v=1.0.32048938",
  "./kinh-dich-tuong.js?v=1.0.70094602",
  "./kinh-dich.js?v=1.0.173312680",
  "./giai-xam.js?v=1.0.24943650",
  "./xam-chu-sinh.js?v=1.0.56195490",
  "./xam-huyen-thien.js?v=1.0.221128163",
  "./xam-tho-dia.js?v=1.0.259354964",
  "./xam-bao-sinh.js?v=1.0.260792651",
  "./xam-quan-am.js?v=1.0.208420697",
  "./xam-quan-thanh.js?v=1.0.218699791",
  "./xam-thien-hau.js?v=1.0.52480018",
  "./xam-thien-hau-100.js?v=1.0.74395168",
  "./xam-huynh-dai-tien.js?v=1.0.38113385",
  "./xam-lu-to.js?v=1.0.210999773",
  "./xam-nguyet-lao.js?v=1.0.85058371",
  "./xam-giang-dong-vuong.js?v=1.0.169726625",
  "./xam-hong-an.js?v=1.0.232629882",
  "./xam-chu-sinh-duong.js?v=1.0.49304544",
  "./xam-ve-phong.js?v=1.0.104504399",
  "./xam-phu-thien.js?v=1.0.93302560",
  "./xam-tu-thanh.js?v=1.0.197676876",
  "./xam-huyen-chan.js?v=1.0.87070477",
  "./xam-linh-ky.js?v=1.0.171956266",
  "./van-khan.js?v=1.0.128585232",
  "./dinh-den-chua-data.js?v=1.0.169477749",
  "./dinh-den-chua.js?v=1.0.168651044",
  "./hat-van.js?v=1.0.32301426",
  "./van-te-co.js?v=1.0.253392592",
  "./van-co.js?v=1.0.214751996",
  "./van-han.js?v=1.0.133593874",
  "./van-han-ui.js?v=1.0.168491634",
  "./xem-viec.js?v=1.0.51289907",
  "./xem-viec-ui.js?v=1.0.21310374",
  "./hop-hon.js?v=1.0.126362861",
  "./huyen-khong.js?v=1.0.266725316",
  "./la-ban.js?v=1.0.39446734",
  "./la-kinh.js?v=1.0.158646382",
  "./la-ban-mat.js?v=1.0.106680326",
  "./la-ban-ui.js?v=1.0.15509441",
  "./lo-ban.js?v=1.0.218562832",
  "./fonts/han-la-ban.woff2",
  "./than-so-hoc.js?v=1.0.44855350",
  "./tien-ich-3-ui.js?v=1.0.217209310",
  "./engine-worker.js?v=1.0.8176721",
  "./engine.zip",
  "./manifest.webmanifest",
  "./icons/bieu-tuong.svg",
  "./icons/bieu-tuong-180.png",
  "./icons/bieu-tuong-192.png",
  "./icons/bieu-tuong-512.png",
  "./icons/bieu-tuong-512-day.png",
];
const OPTIONAL_ASSETS = [
  "./dinh-den-chua-co.js?v=1.0.94963783",
  "./dinh-den-chua-mo-rong.js?v=1.0.90580993",
  "./dinh-den-chua-ds-bac.js?v=1.0.46915434",
  "./dinh-den-chua-ds-trung.js?v=1.0.262584422",
  "./dinh-den-chua-ds-nam.js?v=1.0.135478319",
];
// Pyodide (~13 MB) nằm trong cache riêng theo phiên bản Pyodide, nên mỗi lần
// cập nhật app không phải tải lại 13 MB này.
const VENDOR_CACHE = "tuvi-vendor-pyodide-0.27.7";
const VENDOR_ASSETS = [
  "./vendor/pyodide/pyodide.js",
  "./vendor/pyodide/pyodide.asm.js",
  "./vendor/pyodide/pyodide.asm.wasm",
  "./vendor/pyodide/python_stdlib_tuvi_pyc.zip",
  "./vendor/pyodide/pyodide-lock-tuvi.json",
];

const DOCUMENT_TIMEOUT_MS = 1500;
let hiepAiEndpoint = "";

function normalizeAiEndpoint(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function validAiEndpoint(value) {
  return value.startsWith("https://") || value.startsWith("http://localhost") || value.startsWith("http://127.0.0.1");
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function proxyAiHealth() {
  if (!hiepAiEndpoint) return jsonResponse({ error: "Chưa cấu hình AI fallback." }, 503);
  try {
    const response = await fetch(hiepAiEndpoint, {
      method: "GET",
      headers: { "Accept": "application/json" },
      cache: "no-store",
    });
    const body = await response.text();
    return new Response(body, {
      status: response.status,
      headers: { "Content-Type": response.headers.get("Content-Type") || "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (error) {
    return jsonResponse({ error: `AI fallback health lỗi: ${String(error?.message || error)}` }, 502);
  }
}

async function proxyAiAnalyze(request) {
  if (!hiepAiEndpoint) return jsonResponse({ error: "Chưa cấu hình AI fallback." }, 503);
  try {
    const body = await request.arrayBuffer();
    const response = await fetch(`${hiepAiEndpoint}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": request.headers.get("Content-Type") || "application/json",
        "Accept": "application/json",
      },
      body,
      cache: "no-store",
    });
    const result = await response.arrayBuffer();
    return new Response(result, {
      status: response.status,
      headers: { "Content-Type": response.headers.get("Content-Type") || "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (error) {
    return jsonResponse({ error: `AI fallback analyze lỗi: ${String(error?.message || error)}` }, 502);
  }
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "hiep-ai-endpoint") return;
  const endpoint = normalizeAiEndpoint(data.endpoint);
  const ok = validAiEndpoint(endpoint);
  hiepAiEndpoint = ok ? endpoint : "";
  const port = event.ports?.[0];
  if (port) {
    port.postMessage(ok
      ? { ok: true }
      : { ok: false, error: "AI fallback phải dùng HTTPS hoặc localhost." });
  }
});

async function precache(cacheName, assets, skipExisting) {
  const cache = await caches.open(cacheName);
  await Promise.all(assets.map(async (asset) => {
    if (skipExisting && await cache.match(asset)) return;
    // Số ?v= tính theo nội dung (dong-goi.mjs): bản cũ đã có đúng địa chỉ này thì chép lại, khỏi tải.
    const coSo = asset.includes("?v="), cu = coSo && await caches.match(asset);
    if (cu) { await cache.put(asset, cu); return; }
    const response = await fetch(asset, { cache: coSo ? "default" : "no-cache" });
    if (!response.ok) throw new Error(`Cannot cache ${asset}: HTTP ${response.status}`);
    await cache.put(asset, response);
  }));
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(Promise.all([
    precache(CACHE, CORE_ASSETS, false),
    precache(CACHE, OPTIONAL_ASSETS, false).catch(() => {}),
    // Bộ máy lá số chạy bằng JavaScript nên không tải trước Pyodide (~13 MB) nữa. Nếu app phải dùng
    // bộ máy Python dự phòng, các file Pyodide được lưu vào VENDOR_CACHE ngay lần tải đầu (xem putInCache).
  ]));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE && key !== VENDOR_CACHE).map((key) => caches.delete(key))))
      .then(() => pruneVendorCache())
      .then(() => self.clients.claim())
  );
});

// Xoá khỏi cache Pyodide các file không còn dùng (ví dụ bản thư viện chuẩn đầy đủ cũ).
async function pruneVendorCache() {
  const keep = new Set(VENDOR_ASSETS.map((asset) => new URL(asset, self.location.href).pathname));
  const cache = await caches.open(VENDOR_CACHE);
  const requests = await cache.keys();
  await Promise.all(requests.filter((request) => !keep.has(new URL(request.url).pathname)).map((request) => cache.delete(request)));
}

async function putInCache(request, response) {
  // Máy hết chỗ hoặc chặn lưu trữ thì vẫn phải trả tệp vừa tải cho trang.
  try { await putInCacheOrThrow(request, response); } catch (_) { /* bỏ qua */ }
}
async function putInCacheOrThrow(request, response) {
  if (!response.ok) return;
  const cacheName = new URL(request.url).pathname.includes("/vendor/pyodide/") ? VENDOR_CACHE : CACHE;
  const cache = await caches.open(cacheName);
  await cache.put(request, response);
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/__hiep_ai_proxy__/health")) {
    event.respondWith(proxyAiHealth());
    return;
  }
  if (url.pathname.endsWith("/__hiep_ai_proxy__/analyze")) {
    if (event.request.method !== "POST") {
      event.respondWith(jsonResponse({ error: "Method not allowed" }, 405));
      return;
    }
    event.respondWith(proxyAiAnalyze(event.request));
    return;
  }

  if (event.request.method !== "GET") return;

  const isDocument = event.request.mode === "navigate";
  const isVersionedCore = /\/(index\.html|goi-trang\.js|goi-trang\.css|goi-bo-may\.js|app\.js|cach-cuc\.js|voc-dang\.js|xem-viec\.js|xem-viec-ui\.js|luc-nham\.js|ky-mon\.js|phuong-phap-khac\.js|kinh-dich-hao\.js|kinh-dich-thoan\.js|kinh-dich-tuong\.js|la-so-mo-rong\.js|gio-mat-troi\.js|bat-tu-mo-rong\.js|la-so-ui\.js|la-so-3d\.js|thien-van\.js|sao-troi\.js|bau-troi\.js|tong-hop\.js|anh-la-so\.js|nhap-am-lich\.js|gio-cu\.js|cach-cuc-250\.js|tra-sao\.js|gio-sinh-chi-tiet\.js|gio-sinh\.js|sao-luu\.js|sao-ngay\.js|dong-cong\.js|autonomous\.js|webgpu-failure-guard\.js|offline-summary\.js|hiep-tuvi-ai\.js|hiep-tuvi-knowledge\.js|browser-ai\.js|browser-ai-worker\.js|browser-native-ai\.js|cloud-ai\.js|analysis-choice\.js|bai-ai\.js|ai-lite-router\.js|browser-cpu-ai\.js|browser-cpu-ai-worker\.js|hiep-tuvi-06b\.js|hiep-tuvi-06b-worker\.js|hiep-tuvi-06b-domain\.js|styles\.css|styles-autonomous\.css|styles-lich\.css|styles-dark\.css|giao-dien\.js|lich-ngay-tot\.js|lich-ui\.js|gia-pha\.js|kinh-dich\.js|giai-xam\.js|xam-quan-am\.js|xam-quan-thanh\.js|xam-thien-hau\.js|xam-thien-hau-100\.js|xam-huynh-dai-tien\.js|xam-lu-to\.js|xam-nguyet-lao\.js|xam-giang-dong-vuong\.js|xam-hong-an\.js|xam-chu-sinh-duong\.js|xam-ve-phong\.js|xam-phu-thien\.js|xam-tu-thanh\.js|xam-huyen-chan\.js|van-khan\.js|hat-van\.js|van-han\.js|van-han-ui\.js|hop-hon\.js|phat-giao\.js|huyen-khong\.js|la-ban\.js|la-ban-ui\.js|la-kinh\.js|la-ban-mat\.js|lo-ban\.js|than-so-hoc\.js|tien-ich-3-ui\.js|chia-se\.js|so-la-so\.js|nhac-nho\.js|tab-a11y\.js|tab-lazy\.js|engine-worker\.js|engine-js-worker\.js|service-worker\.js|engine\.zip)$/.test(url.pathname)
    || /\/engine-js\/(lich-hnd|am-duong|dia-ban|py|chart-core|bazi|chart|prompts|web-api)\.js$/.test(url.pathname)
    || /\/knowledge\/(stars|minor-stars|all-stars|palaces|combinations|structures|bazi|schools|y-nghia-sao|luan-cung|phu-tinh-cung)\.js$/.test(url.pathname);
  // File có ?v=... là bản cố định: lấy từ cache ngay, chỉ tải mạng khi chưa có.
  // Đổi phiên bản thì URL đổi nên không bao giờ dùng nhầm bản cũ.
  if (isVersionedCore && !isDocument && url.searchParams.has("v")) {
    event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request).then(async (response) => {
      await putInCache(event.request, response.clone());
      return response;
    }).catch(async () => {
      const fallback = await caches.match(event.request, { ignoreSearch: true });
      if (fallback) return fallback;
      throw new Error(`Offline core asset missing: ${url.pathname}`);
    })));
    return;
  }
  if (isDocument) {
    // Mạng yếu hoặc máy chủ lỗi thì mở bản đã lưu; lượt tải vẫn chạy tiếp để lần sau có bản mới.
    const network = fetch(event.request, { cache: "no-cache" }).then(async (response) => {
      await putInCache(event.request, response.clone());
      return response;
    });
    const cached = async () => (await caches.match(event.request, { ignoreSearch: true })) || caches.match("./index.html");
    event.waitUntil?.(network.catch(() => {}));
    event.respondWith((async () => {
      let timer;
      const slow = new Promise((resolve) => { timer = setTimeout(() => resolve(null), DOCUMENT_TIMEOUT_MS); });
      let response = null, failure = null;
      try { response = await Promise.race([network, slow]); } catch (error) { failure = error; }
      clearTimeout(timer);
      if (response && response.status < 500) return response;
      const hit = await cached();
      if (hit) return hit;
      if (failure) throw failure;
      return response || network; // chưa có bản lưu thì đành chờ mạng
    })());
    return;
  }
  if (isVersionedCore) {
    // File không có ?v: hỏi máy chủ, nếu chưa đổi thì chỉ nhận 304.
    event.respondWith(fetch(event.request, { cache: "no-cache" })
      .then(async (response) => {
        await putInCache(event.request, response.clone());
        return response;
      })
      .catch(async () => {
        const hit = await caches.match(event.request, { ignoreSearch: true });
        if (hit) return hit;
        throw new Error(`Offline core asset missing: ${url.pathname}`);
      }));
    return;
  }

  event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request).then(async (response) => {
    await putInCache(event.request, response.clone());
    return response;
  })));
});

"use strict";

const state = {
  worker: null,
  workerReady: false,
  pending: new Map(),
  nextId: 1,
  chart: null,
  selectedBranch: 1,
  selectedTopic: 0,
  relationAll: false,
  combinedAll: false,
  geminiBusy: false,
};

const $ = (id) => document.getElementById(id);
const html = (value) => String(value ?? "—").replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const normalizeName = (s) => String(s || "").toLocaleLowerCase("vi");
const soVN = (x, d = 1) => Number(x).toFixed(d).replace(".", ","); // số thập phân viết theo lối Việt Nam: 32,4


const GEMINI_ENDPOINT_KEY = "tuvi-gemini-worker-endpoint";
const GEMINI_MODEL_KEY = "tuvi-gemini-model";
const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash";
const WEB_VERSION = "2.15";

// Khung địa chi cố định theo thứ tự người dùng chốt.
// Các cung chức năng và sao chỉ được gán vào khung này, không làm thay đổi vị trí địa chi.
const BRANCH_NAME_BY_ID = Object.freeze({
  1: "Tý", 2: "Sửu", 3: "Dần", 4: "Mão", 5: "Thìn", 6: "Tỵ",
  7: "Ngọ", 8: "Mùi", 9: "Thân", 10: "Dậu", 11: "Tuất", 12: "Hợi",
});
const BRANCH_CLOCKWISE_ORDER = Object.freeze([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2]);
const BRANCH_GRID_POSITIONS = Object.freeze({
  // Khung cố định theo đúng bố cục người dùng chốt:
  // Tỵ   Ngọ   Mùi   Thân
  // Thìn             Dậu
  // Mão              Tuất
  // Dần  Sửu   Tý    Hợi
  6:[1,1], 7:[1,2], 8:[1,3], 9:[1,4],
  5:[2,1], 10:[2,4], 4:[3,1], 11:[3,4],
  3:[4,1], 2:[4,2], 1:[4,3], 12:[4,4],
});

function normalizeEndpoint(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function geminiAnalyzeUrl(endpoint) {
  const value = normalizeEndpoint(endpoint);
  return value.endsWith("/analyze") ? value : `${value}/analyze`;
}

function setGeminiStatus(message, mode = "") {
  const node = $("geminiStatus");
  if (!node) return;
  node.textContent = message;
  node.className = `tag gemini-status ${mode}`.trim();
}

function showCloudFields() {
  const direct = $("cloudMode").value === "direct";
  $("bridgeToken").closest("label").hidden = direct;
  $("geminiEndpoint").closest("label").hidden = direct;
  $("cloudProvider").closest("label").hidden = !direct;
  $("cloudKey").closest("label").hidden = !direct;
}

function showCloudStatus() {
  const status = window.HiepCloudAI?.isAvailable() ? "Đã cấu hình AI Cloud" : "Local Rules sẵn sàng · AI chỉ chạy khi bấm";
  setGeminiStatus(navigator.onLine === false ? "Offline · dùng AI cục bộ/Local Rules" : status, "ready");
}

function restoreGeminiSettings() {
  showCloudStatus();
  if (!window.HiepCloudAI) return;
  const { mode, endpoint, provider, key, token } = window.HiepCloudAI.settings();
  $("cloudMode").value = mode;
  $("geminiEndpoint").value = endpoint;
  $("bridgeToken").value = token || "";
  $("cloudProvider").value = provider;
  $("cloudKey").value = key;
  showCloudFields();
}

function saveGeminiSettings() {
  try {
    window.HiepCloudAI.save({
      mode: $("cloudMode").value,
      endpoint: $("geminiEndpoint").value,
      token: $("bridgeToken").value,
      provider: $("cloudProvider").value,
      key: $("cloudKey").value,
    });
    restoreGeminiSettings();
    toast("Đã lưu cấu hình AI");
  } catch (error) {
    setGeminiStatus(error.message, "error");
  }
}

function inlineMarkdownSafe(value) {
  return html(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_]+)__/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function renderMarkdownSafe(markdown) {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let list = null;
  const closeList = () => {
    if (!list) return;
    out.push(list === "ul" ? "</ul>" : "</ol>");
    list = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      closeList();
      continue;
    }
    let match = line.match(/^(#{1,4})\s+(.+)$/);
    if (match) {
      closeList();
      const level = match[1].length + 1;
      out.push(`<h${level}>${inlineMarkdownSafe(match[2])}</h${level}>`);
      continue;
    }
    match = line.match(/^[-*]\s+(.+)$/);
    if (match) {
      if (list !== "ul") { closeList(); out.push("<ul>"); list = "ul"; }
      out.push(`<li>${inlineMarkdownSafe(match[1])}</li>`);
      continue;
    }
    match = line.match(/^\d+[.)]\s+(.+)$/);
    if (match) {
      if (list !== "ol") { closeList(); out.push("<ol>"); list = "ol"; }
      out.push(`<li>${inlineMarkdownSafe(match[1])}</li>`);
      continue;
    }
    match = line.match(/^>\s?(.+)$/);
    if (match) {
      closeList();
      out.push(`<blockquote>${inlineMarkdownSafe(match[1])}</blockquote>`);
      continue;
    }
    closeList();
    out.push(`<p>${inlineMarkdownSafe(line)}</p>`);
  }
  closeList();
  return out.join("");
}

async function readJsonResponse(response) {
  const text = await response.text();
  if (!text) return {};
  try { return JSON.parse(text); }
  catch (_) { return { error: text }; }
}

// Worker 1.2 bắt buộc mã truy cập; dùng chung ô "Mã cầu nối".
function accessHeader() {
  const token = ($("bridgeToken")?.value || localStorage.getItem("tuvi-bridge-token") || "").trim();
  return token ? { "X-Tuvi-Token": token } : {};
}

async function testGeminiConnection(options = {}) {
  const silent = Boolean(options.silent);
  const endpoint = normalizeEndpoint($("geminiEndpoint").value || localStorage.getItem(GEMINI_ENDPOINT_KEY));
  if (!endpoint) return alert("Chưa nhập địa chỉ Gemini Worker.");
  setGeminiStatus("Đang kiểm tra...", "busy");
  $("testGeminiButton").disabled = true;
  try {
    const response = await fetch(endpoint, { method: "GET", headers: { "Accept": "application/json" }, cache: "no-store" });
    const data = await readJsonResponse(response);
    if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);
    const supports35 = Array.isArray(data.allowed_models) && data.allowed_models.includes(DEFAULT_GEMINI_MODEL);
    setGeminiStatus(supports35 ? "Kết nối tốt · Gemini 3.5" : `Kết nối tốt · ${data.default_model || "Gemini"}`, supports35 ? "ready" : "busy");
    toast(supports35 ? "Worker hỗ trợ Gemini 3.5" : "Worker hoạt động nhưng chưa xác nhận Gemini 3.5");
  } catch (error) {
    setGeminiStatus("Kết nối lỗi", "error");
    if (!silent) alert("Không kết nối được Gemini Worker:\n" + error.message);
  } finally {
    $("testGeminiButton").disabled = false;
  }
}

const AUTO_GEMINI_REPORT_PARTS = Object.freeze([
  "Tổng quan lá số",
  "Cung Mệnh",
  "Cung Phụ Mẫu",
  "Cung Phúc Đức",
  "Cung Điền Trạch",
  "Cung Quan Lộc",
  "Cung Nô Bộc",
  "Cung Thiên Di",
  "Cung Tật Ách",
  "Cung Tài Bạch",
  "Cung Tử Tức",
  "Cung Phu Thê",
  "Cung Huynh Đệ",
  "Bát Tự",
  "Kết luận chung",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function outputTokenLimitForStep(partIndex) {
  return partIndex >= 1 && partIndex <= 12 ? 1200 : 1800;
}

async function requestGeminiPart(endpoint, prompt, model, partIndex) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(geminiAnalyzeUrl(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json", ...accessHeader() },
        body: JSON.stringify({
          prompt,
          model,
          max_output_tokens: outputTokenLimitForStep(partIndex),
          metadata: {
            chart_id: state.chart?.chart_id || null,
            prompt_kind: "auto_report_part",
            report_step: partIndex + 1,
            report_steps_total: AUTO_GEMINI_REPORT_PARTS.length,
            step_title: AUTO_GEMINI_REPORT_PARTS[partIndex],
            sequential_report: true,
          },
        }),
      });
      const data = await readJsonResponse(response);
      if (!response.ok) {
        const error = new Error(data.error || data.message || `HTTP ${response.status}`);
        error.status = response.status;
        throw error;
      }
      if (!data.text) throw new Error("Gemini không trả về nội dung văn bản.");
      return data;
    } catch (error) {
      lastError = error;
      const retryable = [429, 500, 502, 503, 504].includes(Number(error.status || 0));
      if (!retryable || attempt === 1) break;
      setGeminiStatus(`Gemini bận, chờ thử lại bước ${partIndex + 1}/${AUTO_GEMINI_REPORT_PARTS.length}...`, "busy");
      await wait(7000);
    }
  }
  throw lastError || new Error("Không gọi được Gemini.");
}

async function runGeminiAnalysis(options = {}) {
  if (state.geminiBusy) return;
  if (!state.chart) {
    if (!options.automatic) alert("Chưa lập lá số.");
    return;
  }

  const endpoint = normalizeEndpoint($("geminiEndpoint").value || localStorage.getItem(GEMINI_ENDPOINT_KEY));
  if (!endpoint) {
    $("geminiOutput").innerHTML = '<div class="ai-error"><b>Chưa cấu hình Gemini Worker.</b><br>Vào tab Prompt AI để nhập địa chỉ Worker.</div>';
    setGeminiStatus("Chưa cấu hình", "error");
    return;
  }
  const model = DEFAULT_GEMINI_MODEL;
  if ($("geminiModel")) $("geminiModel").value = model;
  localStorage.setItem(GEMINI_ENDPOINT_KEY, endpoint);
  localStorage.setItem(GEMINI_MODEL_KEY, model);

  state.geminiBusy = true;
  const buttons = [$("runGeminiButton"), $("runGeminiInlineButton")].filter(Boolean);
  for (const button of buttons) {
    button.disabled = true;
    button.dataset.label = button.textContent;
    button.textContent = "Gemini đang tổng luận...";
  }
  setGeminiStatus(`Đang phân tích 15 bước`, "busy");
  $("geminiOutput").dataset.raw = "";
  $("geminiOutput").innerHTML = '<div class="ai-loading"><span></span><p>Đang phân tích theo thứ tự: tổng quan → 12 cung → Bát Tự → kết luận.</p></div>';
  activateTab("chart");
  setTimeout(() => $("geminiResultPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);

  const rawParts = [];
  const htmlParts = [];
  const failedSteps = [];
  let usageTokens = 0;

  try {
    try {
      const full = await callWorker("prompt", { kind: "full", index: 0 });
      $("promptKind").value = "full";
      $("promptText").value = String(full.prompt || "").trim();
    } catch (_) {}

    for (let index = 0; index < AUTO_GEMINI_REPORT_PARTS.length; index += 1) {
      const title = AUTO_GEMINI_REPORT_PARTS[index];
      setGeminiStatus(`Đang phân tích bước ${index + 1}/${AUTO_GEMINI_REPORT_PARTS.length}`, "busy");
      $("geminiOutput").innerHTML = [
        ...htmlParts,
        `<div class="ai-loading"><span></span><p>Bước ${index + 1}/${AUTO_GEMINI_REPORT_PARTS.length}: ${html(title)}...</p></div>`,
      ].join("");

      try {
        const promptResult = await callWorker("prompt", { kind: "auto_report_part", index });
        const prompt = String(promptResult.prompt || "").trim();
        if (!prompt) throw new Error(`Prompt bước ${index + 1} đang trống.`);

        const data = await requestGeminiPart(endpoint, prompt, model, index);
        const sectionHeading = `${index + 1}. ${title.toUpperCase()}`;
        rawParts.push(`# ${sectionHeading}\n\n${data.text}`);
        htmlParts.push(`<section class="ai-report-part"><h2>${html(sectionHeading)}</h2>${renderMarkdownSafe(data.text)}</section>`);
        usageTokens += Number(data.usage?.total_token_count || data.usage?.totalTokenCount || 0);
      } catch (error) {
        failedSteps.push(`${index + 1}. ${title}`);
        const message = `Không hoàn thành bước này: ${error.message}`;
        rawParts.push(`# ${index + 1}. ${title.toUpperCase()}\n\n${message}`);
        htmlParts.push(`<section class="ai-report-part ai-step-error"><h2>${html(`${index + 1}. ${title.toUpperCase()}`)}</h2><div class="ai-error">${html(message)}</div></section>`);
      }

      $("geminiOutput").dataset.raw = rawParts.join("\n\n---\n\n");
      $("geminiOutput").innerHTML = htmlParts.join("");
      if (index < AUTO_GEMINI_REPORT_PARTS.length - 1) await wait(850);
    }

    const summary = failedSteps.length
      ? `Hoàn thành ${AUTO_GEMINI_REPORT_PARTS.length - failedSteps.length}/${AUTO_GEMINI_REPORT_PARTS.length} bước · Thiếu: ${failedSteps.join(", ")}`
      : `Hoàn thành đủ ${AUTO_GEMINI_REPORT_PARTS.length} bước`;
    $("geminiOutput").innerHTML = `<div class="ai-meta">${html(summary)} · Mô hình: ${html(model)}${usageTokens ? ` · Tổng token ghi nhận: ${html(usageTokens)}` : ""}</div>${htmlParts.join("")}`;
    setGeminiStatus(failedSteps.length ? "Hoàn thành nhưng còn bước lỗi" : "Đã hoàn thành báo cáo", failedSteps.length ? "busy" : "ready");
    toast(failedSteps.length ? "Đã lập lá số; một số bước AI chưa hoàn thành" : "Đã lập lá số và hoàn thành tổng luận AI");
  } finally {
    state.geminiBusy = false;
    for (const button of buttons) {
      button.disabled = false;
      button.textContent = button.dataset.label || "Phân tích lại toàn bộ";
    }
  }
}

function clearGeminiResult() {
  $("geminiOutput").dataset.raw = "";
  $("geminiOutput").innerHTML = '<p class="muted">Đã xóa kết quả luận giải.</p>';
}

function toast(message) {
  const node = $("toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.remove("show"), 2300);
}

function setProgress(message, progress) {
  $("progressText").textContent = message;
  $("progressBar").style.width = `${Math.max(2, Math.min(100, progress || 0))}%`;
}

function setEngineState(mode, message) {
  $("engineState").className = `engine-state ${mode || ""}`;
  $("engineMessage").textContent = message;
}

function rejectPendingRequests(error) {
  for (const pending of state.pending.values()) pending.reject(error);
  state.pending.clear();
}

// Bộ máy JavaScript (nhanh, ~156 KB) là mặc định. Bộ máy Python (Pyodide) giữ làm dự phòng:
// tự chuyển sang nếu bản JS lỗi khi khởi động, hoặc ép dùng bằng ?engine=python / localStorage tuvi-engine=python.
const ENGINE_WORKERS = { js: "goi-bo-may.js?v=1.0.77657256", python: "engine-worker.js?v=1.0.8176721" };
function engineChoice() {
  try {
    const q = new URLSearchParams(location.search).get("engine");
    if (q === "python" || q === "js") return q;
    return localStorage.getItem("tuvi-engine") === "python" ? "python" : "js";
  } catch (_) { return "js"; }
}

function initWorker(kind = engineChoice()) {
  const worker = new Worker(ENGINE_WORKERS[kind] || ENGINE_WORKERS.js);
  state.worker = worker;
  state.engineKind = kind;
  state.workerReady = false;
  const chuyenDuPhong = (why) => {
    if (kind !== "js" || state.worker !== worker) return false;
    console.warn("Bộ máy JavaScript lỗi, chuyển sang bộ máy Python dự phòng:", why);
    worker.terminate();
    rejectPendingRequests(new Error("Đang chuyển sang bộ máy dự phòng, hãy bấm lập lá số lại."));
    $("generateButton").disabled = true;
    $("progressWrap").style.display = "";
    initWorker("python");
    return true;
  };
  worker.onmessage = (event) => {
    const msg = event.data || {};
    if (msg.type === "status") {
      setProgress(msg.message, msg.progress);
      setEngineState("", msg.message);
    } else if (msg.type === "ready") {
      state.workerReady = true;
      setProgress(msg.message, 100);
      setEngineState("ready", msg.message);
      $("generateButton").disabled = false;
      setTimeout(() => $("progressWrap").style.display = "none", 700);
      // Người dùng quay lại: tự vẽ lại lá số lần trước ngay khi bộ máy sẵn sàng, khỏi bấm thêm.
      if (window.__TUVI_TU_LINK__ || (!state.chart && docMay("tuvi-web-last-input"))) generate(null, { auto: true });
    } else if (msg.type === "fatal") {
      if (chuyenDuPhong(msg.error)) return;
      setEngineState("error", "Không tải được bộ máy");
      setProgress("Lỗi: " + msg.error + " — hãy nhấn Ctrl+F5 hoặc xóa dữ liệu trang rồi tải lại.", 100);
      rejectPendingRequests(new Error(msg.error || "Bộ máy khởi động thất bại"));
    } else if (msg.type === "response") {
      const pending = state.pending.get(msg.id);
      if (!pending) return;
      state.pending.delete(msg.id);
      msg.ok ? pending.resolve(msg) : pending.reject(new Error(msg.error || "Lỗi không xác định"));
    }
  };
  worker.onerror = (event) => {
    if (chuyenDuPhong(event.message)) { event.preventDefault?.(); return; }
    setEngineState("error", "Worker gặp lỗi");
    setProgress(event.message, 100);
    rejectPendingRequests(new Error(event.message || "Worker gặp lỗi"));
  };
}

function callWorker(action, payload = {}) {
  return new Promise((resolve, reject) => {
    if (!state.workerReady && action !== "health") return reject(new Error("Bộ máy chưa sẵn sàng"));
    const id = state.nextId++;
    const timeoutMs = action.startsWith("generate") ? 120000 : 30000;
    const timer = setTimeout(() => {
      if (!state.pending.delete(id)) return;
      reject(new Error(action.startsWith("generate")
        ? "Bộ máy tính quá 120 giây. Hãy tải lại trang và thử lại."
        : "Bộ máy không phản hồi sau 30 giây."));
    }, timeoutMs);
    state.pending.set(id, {
      resolve(value) { clearTimeout(timer); resolve(value); },
      reject(error) { clearTimeout(timer); reject(error); },
    });
    state.worker.postMessage({ id, action, payload });
  });
}

// Hợp hôn: lập lá số người kia mà không thay lá số đang mở (kể cả lá số dùng cho luận AI).
window.TuviHopHonHost = {
  chart: () => state.chart,
  lap: (input) => callWorker("generate_extra", input).then((r) => r.chart),
};

function populateTime24Selects() {
  const hourNode = $("birthHour");
  const minuteNode = $("birthMinute");
  if (!hourNode || !minuteNode) return;
  hourNode.innerHTML = '<option value="">Chọn giờ</option>' + Array.from({ length: 24 }, (_, value) => {
    const label = String(value).padStart(2, "0");
    return `<option value="${value}">${label}</option>`;
  }).join("");
  minuteNode.innerHTML = '<option value="">Chọn phút</option>' + Array.from({ length: 60 }, (_, value) => {
    const label = String(value).padStart(2, "0");
    return `<option value="${value}">${label}</option>`;
  }).join("");
}

// Năm dương lịch hiện tại theo giờ Việt Nam (UTC+7, không đổi giờ mùa hè), dù máy đặt múi giờ nào.
function namHienTaiVN(now = new Date()) {
  return new Date(now.getTime() + 7 * 3600 * 1000).getUTCFullYear();
}

function readBirthTime24() {
  if ($("birthHour").value === "") throw new Error("Vui lòng chọn giờ sinh.");
  if ($("birthMinute").value === "") throw new Error("Vui lòng chọn phút sinh.");
  const hour = Number($("birthHour").value);
  const minute = Number($("birthMinute").value);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw new Error("Giờ sinh phải nằm trong khoảng 00–23.");
  }
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
    throw new Error("Phút sinh phải nằm trong khoảng 00–59.");
  }
  return { hour, minute, text: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}` };
}

function validateFixedBranchFrame(chart) {
  const seenPositions = new Set();
  for (const branchId of BRANCH_CLOCKWISE_ORDER) {
    const pos = BRANCH_GRID_POSITIONS[branchId];
    if (!pos) throw new Error(`Thiếu vị trí khung cho ${BRANCH_NAME_BY_ID[branchId]}.`);
    const key = pos.join(":");
    if (seenPositions.has(key)) throw new Error("Khung địa chi bị trùng vị trí.");
    seenPositions.add(key);
  }
  const byId = new Map((chart?.palaces || []).map(p => [Number(p.branch_id), p]));
  for (const branchId of BRANCH_CLOCKWISE_ORDER) {
    const palace = byId.get(branchId);
    if (!palace) throw new Error(`Dữ liệu thiếu cung ${BRANCH_NAME_BY_ID[branchId]}.`);
    if (String(palace.branch_name) !== BRANCH_NAME_BY_ID[branchId]) {
      throw new Error(`Sai khung địa chi: ID ${branchId} phải là ${BRANCH_NAME_BY_ID[branchId]}, không phải ${palace.branch_name}.`);
    }
  }
  const canonical = ["mệnh","phụ mẫu","phúc đức","điền trạch","quan lộc","nô bộc","thiên di","tật ách","tài bạch","tử tức","phu thê","huynh đệ"];
  const menh = Number(chart?.heaven?.menh_branch);
  const menhIndex = BRANCH_CLOCKWISE_ORDER.indexOf(menh);
  if (menhIndex < 0) throw new Error("Không xác định được cung Mệnh trên khung địa chi cố định.");
  canonical.forEach((name, offset) => {
    const branchId = BRANCH_CLOCKWISE_ORDER[(menhIndex + offset) % 12];
    const palace = byId.get(branchId);
    const actual = normalizeName(palace?.palace_name);
    if (actual !== name) {
      throw new Error(`Sai thứ tự cung chức: ${BRANCH_NAME_BY_ID[branchId]} phải là ${name}, hiện là ${actual || "trống"}.`);
    }
  });
  const menhPalace = byId.get(menh);
  if (normalizeName(menhPalace?.palace_name) !== "mệnh") {
    throw new Error("Cung Mệnh không nằm tại địa chi Mệnh đã tính.");
  }
  // Tiểu hạn chỉ là lớp dữ liệu hạn; không tham gia xác định địa chi hoặc tên 12 cung.
}

function parseForm() {
  if (!$("birthDate").value) throw new Error("Vui lòng chọn ngày sinh.");
  const [year, month, day] = $("birthDate").value.split("-").map(Number);
  const time = readBirthTime24();
  return {
    name: $("name").value.trim(),
    gender: Number($("gender").value),
    day, month, year, hour: time.hour, minute: time.minute,
    annual_year: Number($("annualYear").value),
    tu_hoa_method: $("tuHoaMethod").value,
  };
}

// Giờ mặt trời thật: chỉ đổi giờ gửi cho bộ máy; ô nhập và dữ liệu lưu vẫn giữ giờ đồng hồ.
const KHOA_GIO_THAT = "tuvi-gio-that";
function apGioThat(f) {
  const G = window.GioMatTroi, bat = $("gioThat")?.checked, tinh = $("gioThatTinh")?.value, kd = G?.kinhDoTinh?.(tinh);
  const ghi = $("gioThatGhi");
  if (ghi && !ghi.dataset.goc) ghi.dataset.goc = ghi.textContent;
  if (!G || !bat || kd == null) { if (ghi) ghi.textContent = ghi.dataset.goc; return f; }
  const h = G.hieuChinh(f, kd, G.mienTinh?.(tinh) || null), p2 = (n) => String(n).padStart(2, "0");
  const mui = h.truMuiGio ? `đồng hồ khi đó chạy theo UTC+${h.muiGio} nên trừ ${h.truMuiGio} phút, ` : "";
  if (ghi) ghi.textContent = `Lá số lập theo ${p2(h.hour)}:${p2(h.minute)} ngày ${h.day}/${h.month}/${h.year}, giờ mặt trời thật ở ${tinh}: ${mui}kinh độ ${h.kinhDo >= 0 ? "+" : ""}${String(h.kinhDo).replace(".", ",")} phút, theo mùa ${h.eot >= 0 ? "+" : ""}${String(h.eot).replace(".", ",")} phút, tổng ${h.lech >= 0 ? "+" : ""}${h.lech} phút.`;
  return { ...f, year: h.year, month: h.month, day: h.day, hour: h.hour, minute: h.minute };
}
function ganGioThat() {
  const chon = $("gioThatTinh"), bat = $("gioThat");
  if (!chon || !bat || !window.GioMatTroi || chon.dataset.daGan) return;
  chon.dataset.daGan = "1";
  chon.insertAdjacentHTML("beforeend", window.GioMatTroi.TINH.map(([t]) => `<option>${t}</option>`).join(""));
  let luu = {};
  try { luu = JSON.parse(localStorage.getItem(KHOA_GIO_THAT) || "{}"); } catch (_) {}
  bat.checked = Boolean(luu.bat); if (luu.tinh) chon.value = luu.tinh;
  if (bat.checked) bat.closest("details").open = true;
  const ghiLai = () => { try { localStorage.setItem(KHOA_GIO_THAT, JSON.stringify({ bat: bat.checked, tinh: chon.value })); } catch (_) {} };
  bat.addEventListener("change", ghiLai); chon.addEventListener("change", ghiLai);
}

async function generate(event, { auto = false } = {}) {
  event?.preventDefault();
  if (!state.workerReady) return;
  if (auto && state.generating) return;
  const tuLink = auto && Boolean(window.__TUVI_TU_LINK__);
  window.__TUVI_TU_LINK__ = false;
  state.generating = true;
  const button = $("generateButton");
  button.disabled = true;
  button.textContent = "Đang lập lá số...";
  try {
    const result = await callWorker("generate", apGioThat(parseForm()));
    state.chart = result.chart;
    validateFixedBranchFrame(state.chart);
    $("geminiOutput").dataset.raw = "";
    delete $("geminiOutput").dataset.localRulesRaw;
    $("geminiOutput").innerHTML = '<p class="muted">Đang tạo tổng luận cục bộ...</p>';
    state.selectedBranch = Number(state.chart.heaven.menh_branch || 1);
    state.selectedTopic = 0;
    state.relationAll = false;
    state.combinedAll = false;
    renderAll();
    renderOfflineSummary(state.chart);
    window.LaSoUI?.sauKhiLap?.(state.chart, { auto });
    // Tự mở lại (lần trước, hồ sơ đã lưu, link người khác gửi) thì không ghi đè lá số người dùng tự lập gần nhất.
    const daNho = auto || ghiMay("tuvi-web-last-input", JSON.stringify({ ...parseForm(), nam_luu: namHienTaiVN() }));
    toast(tuLink ? "Đã mở lá số từ link" : auto ? (state.tuHoSo ? "Đã mở hồ sơ đã lưu" : "Đã mở lại lá số lần trước")
      : daNho ? "Đã lập lá số trên thiết bị" : "Đã lập lá số, nhưng máy không cho lưu nên lần sau phải nhập lại");
  } catch (error) {
    // Tự mở lại mà lỗi thì im lặng: người dùng vẫn bấm "Lập lá số" như thường.
    if (tuLink) toast("Chưa lập được lá số từ link, hãy bấm Lập lá số.");
    else if (!auto) alert("Không thể lập lá số:\n" + error.message);
  } finally {
    state.generating = false;
    button.disabled = false;
    button.textContent = "Lập lá số";
  }
}

function renderAll() {
  $("emptyState").hidden = true;
  $("chartContent").hidden = false;
  renderChartHeader();
  renderTuViBoard();
  renderBazi();
  buildSelectors();
  renderRelations();
  renderCombined();
  renderJson();
}

function renderChartHeader() {
  const h = state.chart.heaven;
  $("chartTitle").textContent = h.name || "Lá số";
  $("chartSubtitle").textContent = `${h.gender} · ${h.input_time} · Lưu niên ${h.annual_year_can_chi}`;
}

const gridPositions = BRANCH_GRID_POSITIONS;

// Sao vẫn hiện khi xem gọn, ngoài sao chính và Tứ Hóa.
const SAO_XEM_GON = new Set(["lộc tồn", "thiên mã", "tả phù", "hữu bật", "văn xương", "văn khúc", "thiên khôi", "thiên việt", "đào hoa", "hồng loan", "kình dương", "đà la", "hỏa tinh", "linh tinh", "địa không", "địa kiếp"]);
function starLabel(star, includeElement=false) {
  const stateMark = star.saoDacTinh ? ` <span class="star-state">(${html(star.saoDacTinh)})</span>` : "";
  const element = includeElement ? ` (${html(star.element_name)})` : "";
  const gon = /^Hóa /.test(star.saoTen) || SAO_XEM_GON.has(star.saoTen.toLowerCase()) ? " star-gon" : "";
  return `<span class="star${gon}" data-sao="${html(star.saoTen)}" style="color:${html(star.element_color || '#333')}">${html(star.saoTen)}${element}${stateMark}</span>`;
}

function renderStarList(stars) {
  return stars.length ? stars.map(s => starLabel(s)).join("") : `<span class="muted">—</span>`;
}

function findTrangSinh(palace) {
  return palace.stars.find(s => s.nature === "trang_sinh");
}

function renderPalace(p) {
  const majors = p.stars.filter(s => s.nature === "main");
  const good = p.stars.filter(s => s.nature === "good");
  const bad = p.stars.filter(s => s.nature === "bad");
  const ts = findTrangSinh(p);
  const annualGood = (p.annual_stars || []).filter(s => s.nature === "good");
  const annualBad = (p.annual_stars || []).filter(s => s.nature === "bad");
  const [row,col] = gridPositions[p.branch_id];
  const can = window.LaSoMoRong?.canCung?.(state.chart)?.[p.branch_id];
  return `<article class="palace ${p.branch_id === state.selectedBranch ? 'selected' : ''}" data-branch="${p.branch_id}" style="grid-row:${row};grid-column:${col}">
    <div class="palace-head"><span class="palace-branch">${can ? `<span class="palace-can">${html(can)} </span>` : ""}${html(BRANCH_NAME_BY_ID[p.branch_id] || p.branch_name)}</span><button type="button" class="palace-name" aria-label="${html(p.palace_name)}${p.is_body ? ", cung an Thân" : ""}. Xem chi tiết">${html(p.palace_name)}${p.is_body ? '<span class="body-mark">THÂN</span>' : ''}</button><span class="palace-limit" title="Đại hạn bắt đầu từ tuổi này">${html(p.major_limit)}</span></div>
    <div class="major-stars">${renderStarList(majors)}</div>
    <div class="star-columns">
      <div class="star-column good"><h4>SAO TỐT</h4><div class="star-list">${renderStarList(good)}</div></div>
      <div class="star-column bad"><h4>SAO XẤU</h4><div class="star-list">${renderStarList(bad)}</div></div>
    </div>
    ${(annualGood.length || annualBad.length) ? `<div class="annual-group"><div class="annual-title">LƯU NIÊN ${html(state.chart.annual.year)}</div><div class="star-columns"><div class="star-list">${renderStarList(annualGood)}</div><div class="star-list" style="text-align:right">${renderStarList(annualBad)}</div></div></div>` : ''}
    <div class="blockers"><span>${p.has_tuan ? '<b class="tuan">TUẦN</b>' : ''}</span><span>${p.has_triet ? '<b class="triet">TRIỆT</b>' : ''}</span></div>
    <div class="palace-bottom"><span class="minor-limit">Tiểu hạn ${html(p.minor_limit)}</span><span>${ts ? html(ts.saoTen) : '—'}</span><span>ĐH ${html(p.major_limit)}</span></div>
  </article>`;
}

function renderCenter() {
  const h = state.chart.heaven;
  const them = window.LaSoMoRong?.moRong?.(state.chart) || null;
  const dong = (ten, chu, phu) => `<div${phu ? ' class="phu"' : ""}><dt>${ten}</dt><dd>${chu}</dd></div>`; // phu: ẩn khi xem gọn
  return `<section class="center-info">
    <h2>THÔNG TIN LÁ SỐ</h2>
    <dl class="center-grid">
      ${dong("Họ tên", html(h.name) || "—")}
      ${dong("Dương lịch", html(h.input_time))}
      ${dong("Âm lịch", `${html(h.lunar_date || h.chart_lunar_date)}${h.lunar_date && h.chart_lunar_date && h.lunar_date !== h.chart_lunar_date ? ` <small>(an sao theo ${html(h.chart_lunar_date)})</small>` : ""}${h.rolled_at_23 ? ` <small>(sau 23h, tính sang ngày hôm sau)</small>` : ""}`)}
      ${dong("Tứ trụ", `${html(h.year_can_chi)} · ${html(h.month_can_chi)} · ${html(h.day_can_chi)} · ${html(h.hour_can_chi)}`)}
      ${dong("Âm dương", html(h.am_duong_menh))}
      ${dong("Bản mệnh", `${html(them?.napAm?.ten || h.ban_menh)}${them?.napAm?.y ? ` <small>(${html(them.napAm.y)})</small>` : ""}`)}
      ${dong("Cục", `${html(h.cuc)} — ${html(h.menh_cuc_relation)}`)}
      ${dong("Thân cư", html(h.than_cu || h.than_palace || "—"))}
      ${dong("Chủ Mệnh / Thân", `${html(h.menh_chu)} / ${html(h.than_chu)}`, true)}
      ${dong("Chiều đại hạn", html(h.major_limit_direction || "—"), true)}
      ${dong("Lưu niên", `${html(h.annual_year)} — ${html(h.annual_year_can_chi)}`, true)}
      ${them ? dong("Lai nhân cung", html(them.laiNhan ? `${them.laiNhan.cung} (${them.laiNhan.canChi})` : "—"), true) : ""}
      ${them ? dong("Cân lượng", `${html(them.canLuong.text)}${them.canLuong.khac ? ` <small>(bảng khác: ${html(them.canLuong.khac.text)})</small>` : ""}`, true) : ""}
      ${dong("Mã lá số", html(state.chart.chart_id), true)}
    </dl>
    <div class="center-note">${html(h.placement_profile_label)}. ${html(h.time_rule)}</div>
  </section>`;
}

function renderTuViBoard() {
  const board = $("tuviBoard");
  board.innerHTML = state.chart.palaces.map(renderPalace).join("") + renderCenter();
}
function selectPalace(branchId) {
  state.selectedBranch = Number(branchId);
  state.relationAll = false;
  $("relationSelect").value = String(state.selectedBranch);
  $("tuviBoard").querySelectorAll(".palace").forEach(node => node.classList.toggle("selected", Number(node.dataset.branch) === state.selectedBranch));
  renderRelations();
}
function onBoardClick(event) {
  const node = event.target.closest?.(".palace");
  if (!node) return;
  selectPalace(node.dataset.branch);
  window.LaSoUI?.moCung?.(state.selectedBranch, event.target.closest(".star")?.dataset.sao || "");
}

const elementColors = {"Kim":"#6B7280","Mộc":"#15803D","Thủy":"#1D4ED8","Hỏa":"#DC2626","Thổ":"#A16207"};
function cachCucHtml(bt) {
  const c = bt?.cachCuc;
  if (!c) return "";
  return `<div class="cach-cuc-bt"><h4>Cách cục: ${html(c.ten)}</h4><p>${html(c.y)}</p>${c.xet ? `<p>${html(c.xet)}</p>` : ""}<p class="muted">Lấy theo tháng sinh (Tử Bình Chân Thuyên)${c.lo ? `, can ${html(c.can)} tàng trong chi tháng lộ ra` : ""}. ${bt.ngoaiCach ? "" : " Không thấy dấu hiệu tòng cách, chưa xét hóa khí cách."} Phái xét theo vượng suy có thể ra kết quả khác.</p>${bt.ngoaiCach ? `<p><b>Dấu hiệu ngoại cách: ${html(bt.ngoaiCach.ten)}.</b> ${html(bt.ngoaiCach.y)} Các phái định tòng cách khác nhau nhiều, nên xem để tham khảo.</p>` : ""}</div>`;
}

function renderBazi() {
  const b = state.chart.bazi;
  $("baziBasis").textContent = `${b.month_method_name} · ${b.month_basis_label}`;
  const bt = window.BatTuMoRong?.moRong?.(b, state.chart.annual?.year) || null;
  $("baziPillars").innerHTML = b.pillars.map((p, i) => `<article class="pillar">
    <div class="pillar-label">TRỤ ${html(p.label).toUpperCase()}</div>
    <div class="pillar-text">${html(p.text)}</div>
    <div class="pillar-meta">${html(p.ten_god)}<br>Can ${html(p.stem_element)} · Chi ${html(p.branch_element)}<br>Nạp âm: ${html(window.LaSoMoRong?.hoaTen?.(p.nap_am) || p.nap_am)}<br>Tàng can: ${p.hidden_stems.map(x=>html(x.stem)+' ('+html(x.ten_god)+')').join(', ')}${bt ? `<br>Vòng trường sinh: ${html(bt.tru[i].truongSinh)}${bt.tru[i].khong ? " · Tuần không" : ""}${bt.tru[i].sao.length ? `<br>Sao: ${html(bt.tru[i].sao.join(", "))}` : ""}` : ""}</div>
  </article>`).join("");
  const dm = b.day_master;
  $("dayMasterCard").innerHTML = `<h3>Nhật chủ</h3><strong style="font-size:22px;color:${elementColors[dm.element] || '#333'}">${html(dm.stem)} ${html(dm.element)}</strong><p>${html(dm.yin_yang)} · ${html(dm.preliminary_strength)} · tỷ lệ trợ lực ${html(dm.support_ratio_percent)}%</p><p><b>Cân bằng sơ bộ:</b> ${html(dm.balancing_elements_preliminary.join(', '))}</p><small>${html(dm.warning)}</small>` + cachCucHtml(bt);
  const percentages = b.element_balance.percentages;
  $("elementBalance").innerHTML = Object.entries(percentages).map(([el,val]) => `<div class="element-row"><b>${html(el)}</b><div class="element-bar"><div class="element-fill" style="width:${val}%;background:${elementColors[el]}"></div></div><span>${soVN(val)}%</span></div>`).join("") + `<small>Vượng: ${html(b.element_balance.dominant)} · Yếu: ${html(b.element_balance.weakest)}</small>`;
  const luck = b.luck_cycles;
  // Tuổi vào giữa năm đang xem, để đánh dấu đại vận đang đi.
  const [ny, nm, nd] = String(state.chart.normalized?.input_solar_datetime || "").slice(0, 10).split("-").map(Number);
  const tuoi = Number(state.chart.annual?.year) + 0.5 - (ny + (nm - 1) / 12 + (nd - 1) / 365);
  $("luckCycles").innerHTML = luck.cycles.map(c => `<div class="luck-cycle${tuoi >= c.start_age && tuoi < c.end_age ? " dang" : ""}"><b>${html(c.text)}</b><br>${soVN(c.start_age)}–${soVN(c.end_age)} tuổi<br>${html(c.ten_god)}</div>`).join("");
}

const palaceOrder = ["mệnh","phụ mẫu","phúc đức","điền trạch","quan lộc","nô bộc","thiên di","tật ách","tài bạch","tử tức","phu thê","huynh đệ"];
function orderedPalaces() {
  if (!state.chart) return [];
  return [...state.chart.palaces].sort((a,b) => {
    const ai = palaceOrder.indexOf(normalizeName(a.palace_name));
    const bi = palaceOrder.indexOf(normalizeName(b.palace_name));
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });
}
function moveSelectedPalace(step) {
  const palaces = orderedPalaces();
  if (!palaces.length) return;
  let index = palaces.findIndex(p => Number(p.branch_id) === Number(state.selectedBranch));
  if (index < 0) index = 0;
  index = (index + step + palaces.length) % palaces.length;
  state.selectedBranch = Number(palaces[index].branch_id);
  state.relationAll = false;
  selectPalace(state.selectedBranch);
}
function buildSelectors() {
  const palaces = orderedPalaces();
  $("relationSelect").innerHTML = palaces.map(p => `<option value="${p.branch_id}">${html(p.palace_name)} — ${html(p.branch_name)}</option>`).join("");
  $("relationSelect").value = String(state.selectedBranch);
  const topics = state.chart.combined_analysis.topics || [];
  $("combinedSelect").innerHTML = topics.map((t,i) => `<option value="${i}">${html(t.topic)}</option>`).join("");
  $("combinedSelect").value = String(state.selectedTopic);
}

function detailsChips(details) {
  if (!details?.length) return '<span class="muted">—</span>';
  return `<div class="star-chips">${details.map(s => `<span class="star-chip" style="color:${html(s.element_color || '#333')}">${html(s.label || `${s.name} (${s.element_name})`)}</span>`).join("")}</div>`;
}
// Mỗi loại quan hệ một câu, xếp theo mức ảnh hưởng quen dùng: bản cung, đối cung, tam hợp, rồi tới các cung còn lại.
const QUAN_HE_CUNG = {
  "Bản cung": "Cung đang xem. Đọc cung này trước.",
  "Đối cung": "Cung đối diện, chiếu thẳng sang; ảnh hưởng mạnh nhất sau bản cung.",
  "Tam hợp": "Cùng nhóm ba cung, đỡ nhau lâu dài.",
  "Giáp cung": "Cung nằm sát bên; xem hai bên đang đỡ hay đang kẹp.",
  "Nhị hợp": "Hợp kín với bản cung; sức nhẹ hơn tam hợp.",
  "Tương hại": "Dễ vướng mắc ngầm với bản cung; chỉ đọc thêm.",
  "Tương phá": "Dễ sứt mẻ, dở dang với bản cung; chỉ đọc thêm.",
};
function relationItem(title, item) {
  if (!item) return "";
  return `<article class="relation-item"><h3>${html(title)} · ${html(item.palace)} tại ${html(item.branch)}</h3>
    <p class="lich-note">${html(QUAN_HE_CUNG[title.replace(/ \d+$/, "")] || "")}</p>
    <p><span class="detail-label">Chính tinh:</span> ${detailsChips(item.major_star_details)}</p>
    <p><span class="detail-label">Sao tốt:</span> ${detailsChips(item.good_star_details)}</p>
    <p><span class="detail-label">Sao xấu:</span> ${detailsChips(item.bad_star_details)}</p>
    <p><span class="detail-label">Tứ Hóa:</span> ${detailsChips(item.transformation_details)}</p>
    <p><span class="detail-label">Tràng Sinh:</span> ${item.trang_sinh_detail ? detailsChips([item.trang_sinh_detail]) : '—'}</p>
    <p><span class="detail-label">Lưu niên:</span> ${detailsChips(item.annual_star_details)}</p>
    <p><b>${item.tuan ? 'Tuần' : ''}${item.tuan && item.triet ? ' · ' : ''}${item.triet ? 'Triệt' : ''}</b></p>
  </article>`;
}
function relationReport(rel) {
  return `<section class="relation-report card"><h2>${html(rel.palace)} tại ${html(rel.branch)}</h2><div class="relation-grid">
    ${relationItem("Bản cung",rel.self)}
    ${relationItem("Đối cung",rel.opposite)}
    ${(rel.trine || []).map((x,i)=>relationItem(`Tam hợp ${i+1}`,x)).join('')}
    ${(rel.adjacent || []).map((x,i)=>relationItem(`Giáp cung ${i+1}`,x)).join('')}
    ${relationItem("Nhị hợp",rel.six_harmony)}
    ${relationItem("Tương hại",rel.harm)}
    ${relationItem("Tương phá",rel.break)}
  </div></section>`;
}
function renderRelations() {
  if (!state.chart) return $("relationsContent").innerHTML = '<div class="empty-state card">Chưa có lá số.</div>';
  const relations = state.chart.relations;
  $("relationsContent").innerHTML = state.relationAll
    ? orderedPalaces().map(p => relationReport(relations[String(p.branch_id)])).join("")
    : relationReport(relations[String(state.selectedBranch)]);
}

function renderCombined() {
  if (!state.chart) return $("combinedContent").innerHTML = '<div class="empty-state card">Chưa có lá số.</div>';
  const topics = state.chart.combined_analysis.topics || [];
  const ve = (_, i) => window.TongHop.html(state.chart, i); // tong-hop.js
  $("combinedContent").innerHTML = state.combinedAll ? topics.map(ve).join("") : ve(null, state.selectedTopic);
}

// Khối JSON dài khoảng 1 triệu ký tự nên chỉ ghi ra trang khi người dùng mở ra xem.
function renderJson() {
  if (!$("jsonRaw").open) return void ($("jsonOutput").textContent = "");
  $("jsonOutput").textContent = state.chart ? JSON.stringify(state.chart, null, 2) : "Chưa có dữ liệu.";
}

async function buildPrompt() {
  if (!state.chart) { toast("Chưa có lá số"); return ""; }
  const kind = $("promptKind").value;
  let index = 0;
  if (kind === "relation") index = state.selectedBranch;
  if (kind === "combined") index = state.selectedTopic;
  $("buildPromptButton").disabled = true;
  try {
    const result = await callWorker("prompt", { kind, index });
    $("promptText").value = result.prompt;
    toast("Đã tạo prompt");
    return result.prompt;
  } catch (e) { alert(e.message); }
  finally { $("buildPromptButton").disabled = false; }
}

function downloadText(filename, content, type="text/plain;charset=utf-8") {
  const blob = new Blob([content], {type});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function copyText(text) {
  await navigator.clipboard.writeText(text);
  toast("Đã sao chép");
}
function downloadJson() {
  if (!state.chart) return;
  downloadText(`tuvi-battu-${state.chart.chart_id}.json`, JSON.stringify(state.chart,null,2), "application/json;charset=utf-8");
}
function saveProfile() {
  try {
    const parsed = parseForm();
    const profile = { ...parsed, date: $("birthDate").value, time: `${String(parsed.hour).padStart(2,"0")}:${String(parsed.minute).padStart(2,"0")}`, nam_luu: namHienTaiVN() };
    localStorage.setItem("tuvi-web-profile", JSON.stringify(profile));
    toast("Đã lưu hồ sơ trên trình duyệt");
  } catch (error) {
    toast(`Chưa lưu được hồ sơ: ${error?.message || error}`);
  }
}
// Trình duyệt chặn lưu trữ (chế độ riêng tư, chặn cookie) thì trang vẫn phải chạy.
function docMay(khoa) { try { return localStorage.getItem(khoa); } catch (_) { return null; } }
function ghiMay(khoa, chu) { try { localStorage.setItem(khoa, chu); return true; } catch (_) { return false; } }
function restoreProfile() {
  const hoSo = docMay("tuvi-web-profile"), raw = hoSo || docMay("tuvi-web-last-input");
  state.tuHoSo = Boolean(hoSo);
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    if (p.name != null) $("name").value = p.name;
    if (p.gender != null) $("gender").value = String(p.gender);
    if (p.date) $("birthDate").value = p.date;
    else if (p.year) $("birthDate").value = `${String(p.year).padStart(4,'0')}-${String(p.month).padStart(2,'0')}-${String(p.day).padStart(2,'0')}`;
    let restoredHour = p.hour;
    let restoredMinute = p.minute;
    if (p.time && (restoredHour == null || restoredMinute == null)) {
      const match = String(p.time).match(/^(\d{1,2}):(\d{1,2})$/);
      if (match) { restoredHour = Number(match[1]); restoredMinute = Number(match[2]); }
    }
    if (restoredHour != null && restoredHour !== "") $("birthHour").value = String(Math.min(23, Math.max(0, Number(restoredHour))));
    if (restoredMinute != null && restoredMinute !== "") $("birthMinute").value = String(Math.min(59, Math.max(0, Number(restoredMinute))));
    // Năm xem lúc lưu là năm đang sống thì sang năm mới phải xem năm mới; chỉ giữ năm người dùng tự chọn khác đi.
    // Bản ghi cũ chưa có nam_luu đều lưu trong 2026.
    if (p.annual_year && Number(p.annual_year) !== (Number(p.nam_luu) || 2026)) $("annualYear").value = p.annual_year;
    if (p.tu_hoa_method) $("tuHoaMethod").value = p.tu_hoa_method;
  } catch (_) {}
}

function activateTab(tabName) {
  document.querySelectorAll(".tab-button").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.tab === tabName)
  );
  document.querySelectorAll(".tab-panel").forEach(panel =>
    panel.classList.toggle("active", panel.id === `tab-${tabName}`)
  );
}

// Có máy không phát beforeprint khi in, nên tự báo trước để các phần đang đóng mở ra rồi mới in.
function inTrang() {
  window.dispatchEvent(new Event("beforeprint"));
  window.print();
}

// Nút "In / Lưu PDF" cho các tab tiện ích: in tab đang mở (xem phần @media print trong styles-lich.css).
function addPrintButtons() {
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const form = panel.querySelector(".lich-form[data-nut-in]") || panel.querySelector(".lich-form"); // tab nhiều khung nhập: khung nào mang data-nut-in thì đặt nút ở đó
    if (!form || "khongIn" in panel.dataset || form.querySelector(".lich-print")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lich-print";
    btn.textContent = "In / Lưu PDF";
    btn.addEventListener("click", inTrang);
    form.appendChild(btn);
  });
}

function bindEvents() {
  addPrintButtons();
  $("birthForm").addEventListener("submit", generate);
  $("tuviBoard").addEventListener("click", onBoardClick);
  $("saveProfileButton").addEventListener("click", saveProfile);
  document.querySelectorAll(".tab-button").forEach(btn =>
    btn.addEventListener("click", () => activateTab(btn.dataset.tab))
  );
  $("relationSelect").addEventListener("change", e => selectPalace(e.target.value));
  $("relationPrev").addEventListener("click", () => moveSelectedPalace(-1));
  $("relationNext").addEventListener("click", () => moveSelectedPalace(1));
  $("relationAll").addEventListener("click", () => { state.relationAll=true; renderRelations(); });
  $("combinedSelect").addEventListener("change", e => { state.selectedTopic=Number(e.target.value); state.combinedAll=false; renderCombined(); });
  $("combinedPrev").addEventListener("click", () => { const n=state.chart?.combined_analysis?.topics?.length||1; state.selectedTopic=(state.selectedTopic-1+n)%n; state.combinedAll=false; $("combinedSelect").value=state.selectedTopic; renderCombined(); });
  $("combinedNext").addEventListener("click", () => { const n=state.chart?.combined_analysis?.topics?.length||1; state.selectedTopic=(state.selectedTopic+1)%n; state.combinedAll=false; $("combinedSelect").value=state.selectedTopic; renderCombined(); });
  $("combinedAll").addEventListener("click", () => { state.combinedAll=true; renderCombined(); });
  $("buildPromptButton").addEventListener("click", buildPrompt);
  $("copyPromptButton").addEventListener("click", () => copyText($("promptText").value));
  $("downloadPromptButton").addEventListener("click", () => downloadText("prompt-tuvi-battu.txt", $("promptText").value));
  $("cloudMode").addEventListener("change", showCloudFields);
  $("cloudProvider").addEventListener("change", () => { $("cloudKey").value = ""; });
  window.addEventListener("online", showCloudStatus);
  window.addEventListener("offline", showCloudStatus);
  $("saveGeminiSettingsButton").addEventListener("click", saveGeminiSettings);
  $("testGeminiButton").addEventListener("click", testGeminiConnection);
  $("runGeminiButton").addEventListener("click", runGeminiAnalysis);
  $("runGeminiInlineButton")?.addEventListener("click", runGeminiAnalysis);
  $("copyGeminiButton").addEventListener("click", () => {
    const value = $("geminiOutput").dataset.raw || $("geminiOutput").innerText;
    copyText(value);
  });
  $("downloadGeminiButton").addEventListener("click", () => {
    const value = $("geminiOutput").dataset.raw || $("geminiOutput").innerText;
    downloadText("luan-giai-gemini.txt", value);
  });
  $("clearGeminiButton").addEventListener("click", clearGeminiResult);
  $("jsonRaw").addEventListener("toggle", renderJson);
  $("copyJsonButton").addEventListener("click", () => state.chart && copyText(JSON.stringify(state.chart,null,2)));
  $("downloadJsonButton").addEventListener("click", downloadJson);
  $("downloadJsonButton2").addEventListener("click", downloadJson);
  $("printButton").addEventListener("click", inTrang);
  // Nghĩa của nhãn: màn hình cảm ứng không hiện chú thích khi rê chuột nên bấm vào nhãn là hiện.
  document.addEventListener("click", e => { const n = e.target.closest?.("[data-nghia]"); if (n) toast(n.dataset.nghia); });
}

window.addEventListener("DOMContentLoaded", () => {
  populateTime24Selects();
  ganGioThat();
  $("annualYear").value = String(namHienTaiVN());
  restoreProfile();
  restoreGeminiSettings();
  bindEvents();
  initWorker();
  // AI là tùy chọn; chỉ kiểm tra kết nối khi người dùng chủ động yêu cầu.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("service-worker.js?v=2.15").catch(()=>{});
});

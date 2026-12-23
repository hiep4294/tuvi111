// Tìm Python chạy được thật để đối chiếu với bộ máy gốc trong engine.zip.
// Trên Windows, "python3" thường chỉ là lối tắt rỗng của Microsoft Store nên phải chạy thử từng lệnh.
import { execFileSync } from "node:child_process";

/** Môi trường cho Python: luôn đọc và in UTF-8 (Windows mặc định cp1252 làm vỡ tiếng Việt). */
export const PY_ENV = { ...process.env, PYTHONUTF8: "1" };

const UNG_VIEN = [["python3"], ["python"], ["py", "-3"]];

/** Trả về đường dẫn python thật (sys.executable), dùng thẳng được với execFileSync. */
export function timPython(ungVien = UNG_VIEN, chay = execFileSync) {
  for (const [lenh, ...thamSo] of ungVien) {
    try {
      const out = chay(lenh, [...thamSo, "-c", "import sys; print(sys.executable)"],
        { encoding: "utf8", env: PY_ENV, stdio: ["ignore", "pipe", "ignore"] }).trim();
      if (out) return out;
    } catch { /* không có hoặc chỉ là lối tắt rỗng: thử lệnh tiếp theo */ }
  }
  throw new Error(`Không tìm thấy Python 3 chạy được (đã thử: ${ungVien.map((x) => x.join(" ")).join(", ")}). Hãy cài Python 3 rồi chạy lại kiểm thử.`);
}

export const PYTHON = timPython();

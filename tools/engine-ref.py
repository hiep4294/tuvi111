# -*- coding: utf-8 -*-
"""Chạy bộ máy Python gốc (engine.zip) để làm chuẩn so sánh cho bản JavaScript (engine-js/).
Đọc từ stdin một mảng JSON các lệnh {"mod": "tuvi_engine.legacy.Lich_HND", "fn": "S2L", "args": [...]}
và in ra mảng kết quả JSON. Chỉ dùng trong kiểm thử, không chạy trên trang."""
import json, sys, zipfile, tempfile, importlib, os

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tmp = tempfile.mkdtemp(prefix="tuvi-engine-")
with zipfile.ZipFile(os.path.join(root, "engine.zip")) as z:
    z.extractall(tmp)
sys.path.insert(0, tmp)

def run(cmd):
    try:
        mod = importlib.import_module(cmd["mod"])
        fn = mod
        for part in cmd["fn"].split("."):
            fn = getattr(fn, part)
        out = fn(*cmd.get("args", []))
        if isinstance(out, str) and cmd.get("json"):
            out = json.loads(out)
        return {"ok": True, "v": out}
    except Exception as exc:  # noqa: BLE001
        return {"ok": False, "e": f"{type(exc).__name__}: {exc}"}

cmds = json.load(sys.stdin)
json.dump([run(c) for c in cmds], sys.stdout, ensure_ascii=False)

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

def _lap_dia_ban(*args):
    from tuvi_engine.legacy.App import lapDiaBan
    from tuvi_engine.legacy.DiaBan import diaBan
    return lapDiaBan(diaBan, *args)

def _lap_thien_ban(nn, tt, nnnn, gio, gt, ten, duongLich, tz, tuHoa, profile):
    from tuvi_engine.legacy.ThienBan import lapThienBan
    db = _lap_dia_ban(nn, tt, nnnn, gio, gt, duongLich, tz, tuHoa, profile)
    return lapThienBan(nn, tt, nnnn, gio, gt, ten, db, duongLich, tz)

DAC_BIET = {"__lapDiaBan": _lap_dia_ban, "__lapThienBan": _lap_thien_ban}

def run(cmd):
    try:
        if cmd["fn"] in DAC_BIET:
            return {"ok": True, "v": json.loads(json.dumps(DAC_BIET[cmd["fn"]](*cmd.get("args", [])), ensure_ascii=False, default=vars))}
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
json.dump([run(c) for c in cmds], sys.stdout, ensure_ascii=False, default=vars)

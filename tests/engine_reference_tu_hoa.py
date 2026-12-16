import json, sys, random, datetime
# Đối chiếu Tứ Hóa theo can năm với bảng chuẩn, độc lập với engine.
# Bảng chung cho 8 can; Canh và Nhâm theo từng trường phái mà engine hỗ trợ.
sys.path.insert(0, sys.argv[1])
import web_api
BASE = {
    0: ("Liêm trinh", "Phá quân", "Vũ khúc", "Thái Dương"),   # Giáp
    1: ("Thiên cơ", "Thiên lương", "Tử vi", "Thái âm"),      # Ất
    2: ("Thiên đồng", "Thiên cơ", "Văn xương", "Liêm trinh"),  # Bính
    3: ("Thái âm", "Thiên đồng", "Thiên cơ", "Cự môn"),       # Đinh
    4: ("Tham lang", "Thái âm", "Hữu bật", "Thiên cơ"),       # Mậu
    5: ("Vũ khúc", "Tham lang", "Thiên lương", "Văn Khúc"),   # Kỷ
    7: ("Cự môn", "Thái Dương", "Văn Khúc", "Văn xương"),     # Tân
    9: ("Phá quân", "Cự môn", "Thái âm", "Tham lang"),        # Quý
}
SCHOOL = {
    "nam_phai_viet": {6: ("Thái Dương", "Vũ khúc", "Thiên đồng", "Thái âm"), 8: ("Thiên lương", "Tử vi", "Tả phù", "Vũ khúc")},
    "toan_thu":      {6: ("Thái Dương", "Vũ khúc", "Thiên đồng", "Thái âm"), 8: ("Thiên lương", "Tử vi", "Thiên phủ", "Vũ khúc")},
    "toan_tap":      {6: ("Thái Dương", "Vũ khúc", "Thái âm", "Thiên đồng"), 8: ("Thiên lương", "Tử vi", "Tả phù", "Vũ khúc")},
}
HOA = ("Hóa lộc", "Hóa quyền", "Hóa khoa", "Hóa kỵ")
random.seed(13)
N = int(sys.argv[2]) if len(sys.argv) > 2 else 300
bad = {}; ex = []; n = 0; cans = set()
for method, extra in SCHOOL.items():
    table = {**BASE, **extra}
    for _ in range(N):
        d = datetime.date(1901, 1, 1) + datetime.timedelta(days=random.randrange(0, 365 * 149))
        g = random.choice([1, -1])
        payload = dict(name="x", gender=g, day=d.day, month=d.month, year=d.year,
                       hour=random.randrange(24), minute=random.randrange(60), tu_hoa_method=method)
        c = json.loads(web_api.generate_chart_json(json.dumps(payload)))["chart"]
        ycan = (c["normalized"]["chart_lunar_year"] + 6) % 10
        cans.add((method, ycan))
        pos = {}
        for p in c["palaces"]:
            for s in p["stars"]:
                pos.setdefault(s["saoTen"], set()).add(p["branch_id"])
        for h, star in zip(HOA, table[ycan]):
            if len(pos.get(h, ())) != 1 or not pos[h] <= pos.get(star, set()):
                k = f"{method}:{ycan}:{h}"
                bad[k] = bad.get(k, 0) + 1
                if len(ex) < 5: ex.append([method, str(d), ycan, h, star, sorted(pos.get(h, ())), sorted(pos.get(star, ()))])
        n += 1
print(json.dumps({"checked": n, "stems": len(cans), "mismatch": bad, "examples": ex}, ensure_ascii=False))

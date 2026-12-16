import json, sys, random, datetime
# Đối chiếu Lưu Tứ Hóa với bảng Tứ Hóa chuẩn, độc lập với engine: theo can của năm xem,
# mỗi sao L.Hóa phải đứng đúng một cung, chính là cung có sao được hóa trên lá số gốc.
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
HOA = ("L.Hóa lộc", "L.Hóa quyền", "L.Hóa khoa", "L.Hóa kỵ")
random.seed(29)
N = int(sys.argv[2]) if len(sys.argv) > 2 else 200
bad = {}; ex = []; n = 0; cans = set()
for method, extra in SCHOOL.items():
    table = {**BASE, **extra}
    for _ in range(N):
        d = datetime.date(1901, 1, 1) + datetime.timedelta(days=random.randrange(0, 365 * 149))
        year = random.randrange(1950, 2100)
        payload = dict(name="x", gender=random.choice([1, -1]), day=d.day, month=d.month, year=d.year,
                       hour=random.randrange(24), minute=random.randrange(60), tu_hoa_method=method, annual_year=year)
        c = json.loads(web_api.generate_chart_json(json.dumps(payload)))["chart"]
        ycan = (year - 4) % 10
        cans.add((method, ycan))
        natal, luu = {}, {}
        for p in c["palaces"]:
            for s in p["stars"]:
                natal.setdefault(s["saoTen"], set()).add(p["branch_id"])
            for s in p["annual_stars"]:
                luu.setdefault(s["saoTen"], set()).add(p["branch_id"])
        for h, star in zip(HOA, table[ycan]):
            if len(luu.get(h, ())) != 1 or luu[h] != natal.get(star, set()):
                k = f"{method}:{ycan}:{h}"
                bad[k] = bad.get(k, 0) + 1
                if len(ex) < 5: ex.append([method, str(d), year, h, star, sorted(luu.get(h, ())), sorted(natal.get(star, ()))])
        # 9 sao lưu tham chiếu cũ vẫn giữ nguyên.
        if c["annual"]["star_count"] != 13:
            bad["count"] = bad.get("count", 0) + 1
        n += 1
print(json.dumps({"checked": n, "stems": len(cans), "mismatch": bad, "examples": ex}, ensure_ascii=False))

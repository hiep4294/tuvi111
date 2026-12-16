import json, sys, random, datetime
# Đối chiếu nhóm sao phụ thứ hai với cách an phổ biến, độc lập với engine:
# Khôi Việt, Hỏa Linh, Quan Phúc, Thiên đức Nguyệt đức, Thiên giải Địa giải,
# Giải thần, Hoa cái Kiếp sát, Thiên không, Thiên la Địa võng, Thiên thương Thiên sứ,
# Quốc ấn Đường phù, Thai phụ Phong cáo.
sys.path.insert(0, sys.argv[1])
import web_api
M = lambda x: (x - 1) % 12 + 1
KHOI = [2, 1, 12, 12, 2, 1, 2, 7, 4, 4]        # can 0=Giáp
VIET = [8, 9, 10, 10, 8, 9, 8, 3, 6, 6]
QUAN = [8, 5, 6, 3, 4, 10, 12, 10, 11, 7]
PHUC = [10, 9, 1, 12, 4, 3, 7, 6, 7, 6]
LOC = [3, 4, 6, 7, 6, 7, 9, 10, 12, 1]
GROUP = {3: 0, 7: 0, 11: 0, 9: 1, 1: 1, 5: 1, 6: 2, 10: 2, 2: 2, 12: 3, 4: 3, 8: 3}  # Dần Ngọ Tuất, Thân Tý Thìn, Tỵ Dậu Sửu, Hợi Mão Mùi
HOA_START = [2, 3, 4, 10]; LINH_START = [4, 11, 11, 11]
HOA_CAI = [11, 5, 2, 8]; KIEP_SAT = [12, 6, 3, 9]
def ref(c, lm, ycan, Y, hb, g):
    s = {}
    s["Thiên khôi"] = KHOI[ycan]; s["Thiên việt"] = VIET[ycan]
    s["Thiên quan"] = QUAN[ycan]; s["Thiên phúc"] = PHUC[ycan]
    k = GROUP[Y]
    thuan = (ycan % 2 == 0) == (g == 1)  # dương nam, âm nữ
    sh = hb - 1
    s["Hỏa tinh"] = M(HOA_START[k] + (sh if thuan else -sh))
    s["Linh tinh"] = M(LINH_START[k] + (-sh if thuan else sh))
    s["Hoa cái"] = HOA_CAI[k]; s["Kiếp sát"] = KIEP_SAT[k]
    s["Thiên đức"] = M(10 + (Y - 1)); s["Nguyệt đức"] = M(6 + (Y - 1))
    s["Thiên giải"] = M(9 + (lm - 1)); s["Địa giải"] = M(8 + (lm - 1))
    s["Giải thần"] = M(11 - (Y - 1))  # cùng cung Phượng các
    s["Thiên không"] = M(Y + 1)
    s["Thiên la"] = 5; s["Địa võng"] = 11
    s["Quốc ấn"] = M(LOC[ycan] + 8); s["Đường phù"] = M(LOC[ycan] - 7)
    khuc = M(5 + (hb - 1))
    s["Thai phụ"] = M(khuc + 2); s["Phong cáo"] = M(khuc - 2)
    names = {p["palace_name"]: p["branch_id"] for p in c["palaces"]}
    s["Thiên thương"] = names.get("Nô bộc", names.get("Nô Bộc"))
    s["Thiên sứ"] = names.get("Tật ách", names.get("Tật Ách"))
    return s
random.seed(17)
N = int(sys.argv[2]) if len(sys.argv) > 2 else 300
bad = {}; ex = []; n = 0
for _ in range(N):
    d = datetime.date(1901, 1, 1) + datetime.timedelta(days=random.randrange(0, 365 * 149))
    g = random.choice([1, -1])
    c = json.loads(web_api.generate_chart_json(json.dumps(dict(name="x", gender=g, day=d.day, month=d.month, year=d.year, hour=random.randrange(24), minute=random.randrange(60)))))["chart"]
    nz = c["normalized"]; ly = nz["chart_lunar_year"]
    s = ref(c, nz["chart_lunar_month"], (ly + 6) % 10, (ly + 8) % 12 + 1, nz["hour_branch"], g)
    pos = {}
    for p in c["palaces"]:
        for x in p["stars"]:
            pos.setdefault(x["saoTen"], set()).add(p["branch_id"])
    for name, want in s.items():
        if pos.get(name) != {want}:
            bad[name] = bad.get(name, 0) + 1
            if len(ex) < 6: ex.append([str(d), g, name, want, sorted(pos.get(name, ()))])
    n += 1
print(json.dumps({"checked": n, "mismatch": bad, "examples": ex}, ensure_ascii=False))

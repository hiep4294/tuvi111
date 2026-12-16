"""Đối chiếu bộ máy lá số với một bản tính độc lập theo quy tắc an sao chuẩn.

Kiểm: cung Mệnh, Thân, Cục, 14 chính tinh, Lộc tồn, Kình dương, Đà la,
Văn xương, Văn khúc, Tả phù, Hữu bật, Thiên mã, tuổi và chiều đại vận, giờ.
Dùng: python3 engine_reference.py <thư mục đã giải nén engine.zip> [số lá số]
"""
import json, sys, random, datetime
sys.path.insert(0, sys.argv[1])
import web_api
M = lambda x: (x - 1) % 12 + 1
CAN = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"]
CHI = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"]
# Nạp âm 60 hoa giáp (theo cặp)
NAP = "Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy".split()
CUC = {"Thủy":2,"Mộc":3,"Kim":4,"Thổ":5,"Hỏa":6}
def sexa(can, chi):  # can 0..9, chi 0..11 -> index 0..59
    for i in range(60):
        if i % 10 == can and i % 12 == chi: return i
def ref(lm, ld, ycan, ychi, hb, gender):
    menh = M(3 + (lm - 1) - (hb - 1)); than = M(3 + (lm - 1) + (hb - 1))
    dan_can = ((ycan % 5) * 2 + 2) % 10  # Giáp/Kỷ -> Bính Dần
    mcan = (dan_can + (menh - 3) % 12) % 10
    cuc = CUC[NAP[sexa(mcan, menh - 1) // 2]]
    k = 0
    while (ld + k) % cuc: k += 1
    q = (ld + k) // cuc
    tv = M(3 + q - 1 + (-k if k % 2 else k))
    tp = M(6 - tv)
    stars = {"Tử vi":tv,"Thiên cơ":M(tv-1),"Thái Dương":M(tv-3),"Vũ khúc":M(tv-4),"Thiên đồng":M(tv-5),"Liêm trinh":M(tv-8),
             "Thiên phủ":tp,"Thái âm":M(tp+1),"Tham lang":M(tp+2),"Cự môn":M(tp+3),"Thiên tướng":M(tp+4),"Thiên lương":M(tp+5),"Thất sát":M(tp+6),"Phá quân":M(tp+10)}
    loc = [3,4,6,7,6,7,9,10,12,1][ycan]
    stars["Lộc tồn"] = loc; stars["Kình dương"] = M(loc+1); stars["Đà la"] = M(loc-1)
    stars["Văn xương"] = M(11 - (hb-1)); stars["Văn Khúc"] = M(5 + (hb-1))
    stars["Tả phù"] = M(5 + (lm-1)); stars["Hữu bật"] = M(11 - (lm-1))
    stars["Thiên mã"] = {0:3,4:3,8:3, 2:9,6:9,10:9, 5:12,9:12,1:12, 11:6,3:6,7:6}[ychi]
    thuan = (ycan % 2 == 0) == (gender == 1)
    limits = {M(menh + (i if thuan else -i)): cuc + 10*i for i in range(12)}
    return menh, than, cuc, stars, limits
random.seed(7)
bad = []; n = 0
for _ in range(int(sys.argv[2]) if len(sys.argv) > 2 else 400):
    d = datetime.date(1901,1,1) + datetime.timedelta(days=random.randrange(0, 365*149))
    h = random.randrange(0, 24); mi = random.randrange(0, 60); g = random.choice([1, -1])
    c = json.loads(web_api.generate_chart_json(json.dumps(dict(name='x', gender=g, day=d.day, month=d.month, year=d.year, hour=h, minute=mi))))
    if not c.get('ok', True) and 'chart' not in c: bad.append(('err', d, h, c)); continue
    c = c['chart']; nz = c['normalized']; hv = c['heaven']
    lm, ld, ly, hb = nz['chart_lunar_month'], nz['chart_lunar_day'], nz['chart_lunar_year'], nz['hour_branch']
    ycan = (ly + 6) % 10; ychi = (ly + 8) % 12
    menh, than, cuc, stars, limits = ref(lm, ld, ycan, ychi, hb, g)
    n += 1
    got = {}
    for p in c['palaces']:
        for s in p['stars']:
            if s['saoTen'] in stars: got.setdefault(s['saoTen'], p['branch_id'])
    errs = []
    if hv['menh_branch'] != menh: errs.append(('menh', hv['menh_branch'], menh))
    if hv['than_branch'] != than: errs.append(('than', hv['than_branch'], than))
    if int(''.join(ch for ch in str(cuc)) ) != {"Thủy":2,"Mộc":3,"Kim":4,"Thổ":5,"Hỏa":6}.get(hv['cuc'].split()[0], 0): errs.append(('cuc', hv['cuc'], cuc))
    for k, v in stars.items():
        if got.get(k) != v: errs.append((k, got.get(k), v))
    for p in c['palaces']:
        if limits.get(p['branch_id']) != p['major_limit']: errs.append(('limit', p['branch_id'], p['major_limit'], limits.get(p['branch_id']))); break
    exp_hb = ((h + 1) // 2) % 12 + 1
    if hb != exp_hb: errs.append(('hour', hb, exp_hb))
    if errs: bad.append((str(d), h, g, (lm, ld, ly), errs[:4]))
print(json.dumps({"checked": n, "mismatch": len(bad), "examples": [str(b) for b in bad[:5]]}, ensure_ascii=False))

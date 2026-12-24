"""Đối chiếu thêm sao phụ: Thái tuế, Không Kiếp, Khốc Hư, Long Phượng, Hồng Hỷ, Đào hoa,
Cô Quả, Hình Riêu Y, Thai Tọa, Quang Quý, Tài Thọ, Đẩu quân, vòng Tràng sinh, Tuần, Triệt,
vòng Bác sỹ, vòng Thái tuế, Tiểu hạn.
Dùng: python3 engine_reference_more.py <thư mục engine.zip đã giải nén> [số lá số]
"""
import json, sys, random, datetime
sys.path.insert(0, sys.argv[1])
import web_api
M = lambda x: (x - 1) % 12 + 1
NAP = "Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy".split()
def sexa(can, chi):
    for i in range(60):
        if i % 10 == can and i % 12 == chi: return i
def ref(lm, ld, ycan, ychi, hb, g):
    Y = ychi + 1  # năm chi, 1=Tý
    menh = M(3 + (lm-1) - (hb-1)); than = M(3 + (lm-1) + (hb-1))
    dan_can = ((ycan % 5) * 2 + 2) % 10
    mcan = (dan_can + (menh - 3) % 12) % 10
    hanh = NAP[sexa(mcan, menh-1)//2]
    s = {}
    s["Thái tuế"] = Y
    s["Địa kiếp"] = M(12 + (hb-1)); s["Địa không"] = M(12 - (hb-1))
    s["Thiên khốc"] = M(7 - (Y-1)); s["Thiên hư"] = M(7 + (Y-1))
    s["Long trì"] = M(5 + (Y-1)); s["Phượng các"] = M(11 - (Y-1))
    s["Hồng loan"] = M(4 - (Y-1)); s["Thiên hỷ"] = M(s["Hồng loan"] + 6)
    s["Đào hoa"] = {1:10,5:10,9:10, 3:4,7:4,11:4, 6:7,10:7,2:7, 12:1,4:1,8:1}[Y]
    co = {12:(3,11),1:(3,11),2:(3,11), 3:(6,2),4:(6,2),5:(6,2), 6:(9,5),7:(9,5),8:(9,5), 9:(12,8),10:(12,8),11:(12,8)}[Y]
    s["Cô thần"], s["Quả tú"] = co
    s["Thiên hình"] = M(10 + (lm-1)); s["Thiên riêu"] = M(2 + (lm-1)); s["Thiên y"] = s["Thiên riêu"]
    ta = M(5 + (lm-1)); huu = M(11 - (lm-1))
    s["Tam thai"] = M(ta + (ld-1)); s["Bát tọa"] = M(huu - (ld-1))
    xuong = M(11 - (hb-1)); khuc = M(5 + (hb-1))
    s["Ân quang"] = M(xuong + (ld-1) - 1); s["Thiên quý"] = M(khuc - (ld-1) + 1)
    s["Thiên tài"] = M(menh + (Y-1)); s["Thiên thọ"] = M(than + (Y-1))
    s["Đẩu quân"] = M(Y - (lm-1) + (hb-1))
    start = {"Thủy":9,"Thổ":9,"Mộc":12,"Kim":6,"Hỏa":3}[hanh]
    thuan = (ycan % 2 == 0) == (g == 1)
    s["Tràng sinh"] = start
    names = ["Tràng sinh","Mộc dục","Quan đới","Lâm quan","Đế vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"]
    for i, n in enumerate(names): s[n] = M(start + (i if thuan else -i))
    loc = [3,4,6,7,6,7,9,10,12,1][ycan]
    for i, n in enumerate(["Bác sỹ","Lực sĩ","Thanh long","Tiểu hao","Tướng quân","Tấu thư","Phi liêm","Hỷ thần","Bệnh phù","Đại hao","Phục binh","Quan phủ"]):
        s["BS:" + n] = M(loc + (i if thuan else -i))
    for i, n in enumerate(["Thái tuế","Thiếu dương","Tang môn","Thiếu âm","Quan phù","Tử phù","Tuế phá","Long đức","Bạch hổ","Phúc đức","Điếu khách","Trực phù"]):
        s["TT:" + n] = M(Y + i)
    s["_tieuhan_start"] = {3:5,7:5,11:5, 9:11,1:11,5:11, 6:8,10:8,2:8, 12:2,4:2,8:2}[Y]
    yi = sexa(ycan, ychi); dstart = yi - yi % 10
    tuan = {M((dstart+10) % 12 + 1), M((dstart+11) % 12 + 1)}
    triet = {0:{9,10},5:{9,10},1:{7,8},6:{7,8},2:{5,6},7:{5,6},3:{3,4},8:{3,4},4:{1,2},9:{1,2}}[ycan]
    return s, tuan, triet
random.seed(11)
N = int(sys.argv[2]) if len(sys.argv) > 2 else 2000
bad = {}; n = 0
for _ in range(N):
    d = datetime.date(1901,1,1) + datetime.timedelta(days=random.randrange(0, 365*149))
    h = random.randrange(0, 24); g = random.choice([1,-1])
    c = json.loads(web_api.generate_chart_json(json.dumps(dict(name='x', gender=g, day=d.day, month=d.month, year=d.year, hour=h, minute=random.randrange(60)))))['chart']
    nz = c['normalized']; lm, ld, ly, hb = nz['chart_lunar_month'], nz['chart_lunar_day'], nz['chart_lunar_year'], nz['hour_branch']
    s, tuan, triet = ref(lm, ld, (ly+6)%10, (ly+8)%12, hb, g)
    got = {}
    for p in c['palaces']:
        for x in p['stars']:
            got.setdefault(x['saoTen'], p['branch_id'])
    # Quan phủ thuộc vòng Bác sỹ, Quan phù thuộc vòng Thái tuế: hai sao khác nhau, từ bản 1.35 mỗi sao một tên
    allpos = {}
    for p in c['palaces']:
        for x in p['stars']:
            allpos.setdefault(x['saoTen'], set()).add(p['branch_id'])
    n += 1
    CHI = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"]
    st = s.pop("_tieuhan_start")
    for p in c['palaces']:
        step = (p['branch_id'] - st) if g == 1 else (st - p['branch_id'])
        exp = CHI[((ly + 8) % 12 + step) % 12]
        if p['minor_limit'] != exp: bad.setdefault('Tiểu hạn', []).append((str(d), g, p['branch_id'], p['minor_limit'], exp)); break
    for k in [k for k in s if k[:3] in ("BS:", "TT:")]:
        v = s.pop(k)
        if v not in allpos.get(k[3:], set()): bad.setdefault(k, []).append((str(d), h, g, sorted(allpos.get(k[3:], set())), v))
    for k, v in s.items():
        if got.get(k) != v: bad.setdefault(k, []).append((str(d), h, g, (lm, ld, ly, hb), got.get(k), v))
    gt = {p['branch_id'] for p in c['palaces'] if p['has_tuan']}; gr = {p['branch_id'] for p in c['palaces'] if p['has_triet']}
    if gt != tuan: bad.setdefault('Tuần', []).append((str(d), sorted(gt), sorted(tuan)))
    if gr != triet: bad.setdefault('Triệt', []).append((str(d), sorted(gr), sorted(triet)))
print(json.dumps({"checked": n, "mismatch": {k: len(v) for k, v in bad.items()}, "examples": {k: [str(x) for x in v[:2]] for k, v in bad.items()}}, ensure_ascii=False))

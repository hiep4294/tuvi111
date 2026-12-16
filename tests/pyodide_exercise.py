# Chạy engine thật rộng: nhiều lá số, mọi loại prompt, đường lỗi.
import json, random, datetime, sys, zipfile, os
import web_api
random.seed(5)
out = []
for i in range(int(EXERCISE_N)):
    d = datetime.date(1901, 1, 1) + datetime.timedelta(days=random.randrange(0, 365 * 199))
    p = dict(name=random.choice(["", "Nguyễn Văn A", "x"]), gender=random.choice([1, -1]), day=d.day, month=d.month, year=d.year,
             hour=random.randrange(24), minute=random.randrange(60), tu_hoa_method=random.choice(["nam_phai_viet", "toan_thu", "toan_tap"]))
    out.append(web_api.generate_chart_json(json.dumps(p)))
    if i % 10 == 0:
        for kind, n in [("relation", 12), ("relations_all", 1), ("combined", 12), ("full", 1), ("auto_report_part", 12), ("bogus", 1)]:
            for k in range(n):
                out.append(web_api.build_prompt_json(kind, k))
out.append(web_api.generate_chart_json("{bad json"))
out.append(web_api.generate_chart_json(json.dumps(dict(name="x", gender=1, day=31, month=2, year=1990, hour=1, minute=0))))
out.append(web_api.generate_chart_json(json.dumps(dict(name="x", gender=1, day=1, month=1, year=1700, hour=1, minute=0))))
out.append(web_api.health_json())
import hashlib
DIGEST = hashlib.sha256("\n".join(out).encode()).hexdigest()
MODS = sorted(m for m, v in sys.modules.items() if getattr(v, "__file__", None) and v.__file__.startswith("/lib/python"))

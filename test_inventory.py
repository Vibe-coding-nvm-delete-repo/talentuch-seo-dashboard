"""Cross-check the dated review files and their summary counts without network access."""
import csv
from collections import Counter
from pathlib import Path

def rows(name):
    with Path(name).open(encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))

pages = rows("page-review.csv")
checks = rows("url-checks.csv")
firms = rows("competitor-review.csv")
assert all(r["Date"]=="2026-12-24" for r in pages+checks+firms)
assert len({r["Category"] for r in pages}) == 18
assert Counter(r["Status"] for r in pages)=={
    "Live page":36,"Live group":5,"Live file":1,"Idea":87,"Reference idea":56,
    "Confirm scope":10,"Needs data":24,"Hub copy":14,"Planning note":4
}
assert sum(not r["CheckedURLs"] for r in pages)==152
paths = [(r["ID"],url) for r in pages if r["CheckedURLs"] for url in r["CheckedURLs"].split(" | ")]
assert paths==[(r["ID"],r["Path"]) for r in checks]
assert len(set(r["Path"] for r in checks))==len(checks)==123
assert Counter(r["HTTP"] for r in checks)=={"200":94,"404":29}
assert sum(r["Result"]=="Live group" for r in checks)==43
assert sum(r["Result"].startswith("Same main text") for r in checks)==14
assert sum(r["Result"].endswith("/sap") for r in checks)==13
assert len({r["Source"] for r in pages if r["Status"]=="Live page"})==36
assert Counter(r["Evidence"] for r in firms)=={
    "Site text":62,"Web review":20,"Title only":3,"Match UNVERIFIED":2,"Inventory only":65,"UNVERIFIED":8
}
types=Counter(r["Type"] for r in firms)
assert [types[t] for t in ("ERP recruiting","Excluded","Self","Duplicate","Unresolved")]==[35,62,2,1,8]
print("237 rows, 123 paths, 160 market decisions and evidence buckets reconciled")

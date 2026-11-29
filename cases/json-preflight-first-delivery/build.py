"""Build a dependency-free, deterministic Python zipapp."""
from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parent
target = root / "dist" / "json-preflight.pyz"
target.parent.mkdir(exist_ok=True)
members = {
    "__main__.py": root / "src" / "json_preflight.py",
    "LICENSE.pre-commit": root / "LICENSE.pre-commit",
    "NOTICE.md": root / "NOTICE.md",
}
with zipfile.ZipFile(target, "w") as archive:
    for name, path in sorted(members.items()):
        info = zipfile.ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        archive.writestr(info, path.read_bytes(), compresslevel=9)
data = target.read_bytes()
print(json.dumps({"artifact": str(target.relative_to(root)),
                  "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}))

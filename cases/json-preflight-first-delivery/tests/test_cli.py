"""Black-box tests, shared by the source command and built artifact."""
from pathlib import Path
import json
import os
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
ENTRY = Path(os.environ.get("JSON_PREFLIGHT_ENTRY", "src/json_preflight.py"))
if not ENTRY.is_absolute():
    ENTRY = ROOT / ENTRY
ENTRY = ENTRY.resolve()


class CliTests(unittest.TestCase):
    def setUp(self):
        work = ROOT / ".test-work"
        work.mkdir(exist_ok=True)
        self.tmp = tempfile.TemporaryDirectory(dir=work)
        self.addCleanup(self.tmp.cleanup)
        self.cwd = Path(self.tmp.name)

    def run_cli(self, items):
        files = []
        before = {}
        for name, data in items:
            if data is not None:
                path = self.cwd / name
                path.write_bytes(data.encode("utf-8") if isinstance(data, str) else data)
                before[path] = path.read_bytes()
            files.append(name)
        result = subprocess.run(
            [sys.executable, "-I", "-B", str(ENTRY), *files],
            cwd=self.cwd, text=True, capture_output=True, timeout=10,
        )
        for path, data in before.items():
            self.assertEqual(path.read_bytes(), data, "input changed")
        return result

    def one(self, data, code, fragment=None):
        result = self.run_cli([("input.json", data)])
        self.assertEqual(result.returncode, code, result.stderr)
        self.assertEqual(result.stderr, "")
        record, = [json.loads(line) for line in result.stdout.splitlines()]
        self.assertEqual(record["file"], "input.json")
        self.assertEqual(record["ok"], code == 0)
        if fragment:
            self.assertIn(fragment, record["error"])
        return record

    def test_valid_json_values(self):
        for value in ['{"name":"示例","items":[1,true,null]}', "[1,2]", "42", "null"]:
            with self.subTest(value=value):
                self.one(value, 0)

    def test_duplicate_root(self):
        self.one('{"mode":"fast","mode":"safe"}', 1, "Duplicate key: mode")

    def test_duplicate_nested(self):
        self.one('{"service":{"port":1,"port":2}}', 1, "Duplicate key: port")

    def test_escaped_key_equivalence(self):
        self.one(r'{"a":1,"\u0061":2}', 1, "Duplicate key: a")

    def test_same_name_in_different_objects(self):
        self.one('{"left":{"id":1},"right":{"id":2}}', 0)

    def test_malformed_json(self):
        for value in ["", '{"a":1,}', '{/* comment */"a":1}']:
            with self.subTest(value=value):
                self.one(value, 1)

    def test_non_json_numbers(self):
        for value in ["NaN", "Infinity", "-Infinity"]:
            with self.subTest(value=value):
                self.one('{"n":' + value + '}', 1, "Non-JSON number")

    def test_invalid_utf8(self):
        self.one(b'{"a":"\xff"}', 1)

    def test_bom_is_not_accepted(self):
        self.one(b'\xef\xbb\xbf{}', 1)

    def test_batch_continues_after_missing_file(self):
        result = self.run_cli([("missing.json", None), ("good.json", "{}")])
        self.assertEqual(result.returncode, 1)
        self.assertEqual(result.stderr, "")
        records = [json.loads(line) for line in result.stdout.splitlines()]
        self.assertEqual([r["ok"] for r in records], [False, True])
        self.assertEqual([r["file"] for r in records], ["missing.json", "good.json"])

    def test_batch_mixed_data(self):
        result = self.run_cli([("bad.json", '{"k":1,"k":2}'), ("good.json", "{}")])
        self.assertEqual(result.returncode, 1)
        records = [json.loads(line) for line in result.stdout.splitlines()]
        self.assertEqual([r["ok"] for r in records], [False, True])

    def test_no_arguments_is_usage_error(self):
        result = self.run_cli([])
        self.assertEqual(result.returncode, 2)
        self.assertIn("usage:", result.stderr)
        self.assertEqual(result.stdout, "")


if __name__ == "__main__":
    unittest.main()

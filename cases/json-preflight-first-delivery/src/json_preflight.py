"""Offline JSON preflight; duplicate-key detector adapted from pre-commit-hooks.

Upstream: cef0300fd0fc4d2a87a85fa2093c6b283ea36f4b/pre_commit_hooks/check_json.py
Copyright (c) 2014 pre-commit dev team: Anthony Sottile, Ken Struys
See LICENSE.pre-commit and NOTICE.md in this distribution.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any, Sequence


def raise_duplicate_keys(ordered_pairs: list[tuple[str, Any]]) -> dict[str, Any]:
    d = {}
    for key, val in ordered_pairs:
        if key in d:
            raise ValueError(f"Duplicate key: {key}")
        else:
            d[key] = val
    return d


def reject_constant(value: str) -> None:
    raise ValueError(f"Non-JSON number: {value}")


def check_file(filename: str) -> dict[str, Any]:
    try:
        with Path(filename).open("r", encoding="utf-8") as stream:
            json.load(
                stream,
                object_pairs_hook=raise_duplicate_keys,
                parse_constant=reject_constant,
            )
    except (OSError, ValueError, RecursionError) as exc:
        return {"file": filename, "ok": False, "error": str(exc)}
    return {"file": filename, "ok": True}


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Check UTF-8 JSON files without rewriting them; reject duplicate keys."
    )
    parser.add_argument("files", nargs="+", help="Local JSON files to check")
    args = parser.parse_args(argv)
    failed = False
    for filename in args.files:
        result = check_file(filename)
        print(json.dumps(result, ensure_ascii=True))
        failed = failed or not result["ok"]
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Bagi rentang frame film jadi N shard berurutan yang menutup semua frame.

Pemakaian: make_shards.py TOTAL SHARDS
Keluaran: JSON satu baris untuk matrix GitHub Actions, mis.
{"include": [{"shard": 0, "start": 0, "end": 100}, ...]}
"""
import json
import sys


def shards(total: int, count: int) -> list[dict]:
    if total <= 0 or count <= 0 or count > total:
        raise ValueError(f"total={total} shards={count} tidak masuk akal")
    base, extra = divmod(total, count)
    out, start = [], 0
    for i in range(count):
        size = base + (1 if i < extra else 0)
        out.append({"shard": i, "start": start, "end": start + size - 1})
        start += size
    return out


if __name__ == "__main__":
    total, count = 3298, 25  # Episode 1 Rumah Terakhir Ibu; workflow lama memanggil 1304 25
    print(json.dumps({"include": shards(total, count)}))

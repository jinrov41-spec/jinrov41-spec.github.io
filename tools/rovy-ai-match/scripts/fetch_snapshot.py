#!/usr/bin/env python3
"""GenRank API v2 (ko) weekly snapshot builder for Rovy AI Taste Match.

Reads GENRANK_API_KEY from the environment only. Never writes the key anywhere.
Usage:
    GENRANK_API_KEY=... python3 scripts/fetch_snapshot.py
Environment:
    GENRANK_SNAPSHOT_OUT  optional output path (default: ../data.json)
"""

from __future__ import annotations

import datetime as dt
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "https://www.genrank.com/api/v2"
HERE = Path(__file__).resolve().parent
DEFAULT_OUT = HERE.parent / "data.json"
CACHE_DIR = HERE / ".cache"
REQUEST_GAP_SEC = 2.1  # contest key: 30 req/min. 2.1s keeps us under the cap.
USER_AGENT = "rovy-ai-match-snapshot/1.0 (+https://jinrov41-spec.github.io/tools/rovy-ai-match/)"

# Friendly names follow the six Korean panel surfaces named in GenRank's docs.
MODEL_SHORT = {
    "openai/gpt-6-luna": "ChatGPT",
    "serpapi/naver-ai-overview": "네이버 AI 브리핑",
    "anthropic/claude-haiku-5.5": "Claude",
    "google/gemini-3.5-flash-lite": "Gemini",
    "serpapi/google-ai-overview": "구글 AI 개요",
    "serpapi/naver-ai-mode": "네이버 AI탭",
}

CATEGORIES = [
    {
        "id": "restaurant",
        "categoryKey": "services-restaurant-brands",
        "emoji": "🍔",
        "prompt": "오늘 저녁, 하나만 먹는다면?",
        "hint": "배달이든 매장이든, 지금 제일 땡기는 한 곳",
        "preferredQuestions": [
            "restaurant-brands-best-general-3",
            "restaurant-brands-best-general",
        ],
    },
    {
        "id": "streaming",
        "categoryKey": "software-entertainment-videostreaming",
        "emoji": "📺",
        "prompt": "주말에 정주행할 앱 하나만 고른다면?",
        "hint": "구독은 하나만 남긴다고 치고",
        "preferredQuestions": [
            "video-streaming-apps-ko",
            "entertainment-videostreaming-best-general-3",
        ],
    },
    {
        "id": "bank",
        "categoryKey": "services-financial-banks",
        "emoji": "🏦",
        "prompt": "월급 통장, 어디에 둘까?",
        "hint": "앱 쓰기 편한 곳 우선",
        "preferredQuestions": [
            "financial-banks-best-general",
            "financial-banks-transactional-general",
        ],
    },
    {
        "id": "card",
        "categoryKey": "services-financial-creditcards",
        "emoji": "💳",
        "prompt": "이번 달 카드 한 장만 만든다면?",
        "hint": "혜택이 제일 땡기는 한 장",
        "preferredQuestions": [
            "credit-cards-offer-rewards-ko",
            "financial-creditcards-best-general-6",
        ],
    },
    {
        "id": "study",
        "categoryKey": "places-study-cafes",
        "emoji": "📚",
        "prompt": "집중 안 될 때, 어디로 갈까?",
        "hint": "조용히 앉아 있어야 한다면",
        "preferredQuestions": [
            "study-cafes-best-general",
            "study-cafes-best-general-4",
        ],
    },
    {
        "id": "ecommerce",
        "categoryKey": "software-ecommerce-platforms",
        "emoji": "🛒",
        "prompt": "온라인에 뭐 좀 팔아본다면, 어디서?",
        "hint": "처음 시작한다고 치고",
        "preferredQuestions": [
            "e-commerce-platforms-easiest-beginners-launching-first-store-ko",
            "ecommerce-platforms-best-general",
        ],
    },
    {
        "id": "sitebuilder",
        "categoryKey": "software-ecommerce-sitebuilders",
        "emoji": "🧱",
        "prompt": "내 사이트 하나 만든다면, 어디로?",
        "hint": "코딩 없이 만든다고 치고",
        "preferredQuestions": [
            "website-builders-ko",
            "website-builders-small-businesses-ko",
        ],
    },
    {
        "id": "travel",
        "categoryKey": "places-travel-attractions",
        "emoji": "🗺️",
        "prompt": "이번 주말, 어디 갈까?",
        "hint": "서울 기준, 당일치기로",
        "preferredQuestions": [
            "travel-attractions-best-general",
            "travel-attractions-best-general-4",
        ],
    },
]

_last_request_at = 0.0


def _wait_gap() -> None:
    global _last_request_at
    wait = REQUEST_GAP_SEC - (time.monotonic() - _last_request_at)
    if wait > 0:
        time.sleep(wait)
    _last_request_at = time.monotonic()


def _cache_path(url: str) -> Path:
    return CACHE_DIR / (hashlib.sha1(url.encode("utf-8")).hexdigest() + ".json")


def api_get(path: str, params: dict[str, str]) -> dict:
    """GET a GenRank API v2 route with ETag reuse, 429 Retry-After and 5xx retry."""
    key = os.environ.get("GENRANK_API_KEY", "").strip()
    if not key:
        raise SystemExit("GENRANK_API_KEY is not set in the environment.")
    query = urllib.parse.urlencode(params)
    url = f"{BASE}{path}?{query}"
    cache_file = _cache_path(url)
    cached = None
    if cache_file.exists():
        try:
            cached = json.loads(cache_file.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            cached = None

    attempts = 0
    while True:
        attempts += 1
        _wait_gap()
        headers = {
            "Authorization": f"Bearer {key}",
            "Accept": "application/json",
            "User-Agent": USER_AGENT,
        }
        if cached and cached.get("etag"):
            headers["If-None-Match"] = cached["etag"]
        req = urllib.request.Request(url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=40) as res:
                body = res.read().decode("utf-8")
                etag = res.headers.get("ETag")
                data = json.loads(body)
                CACHE_DIR.mkdir(parents=True, exist_ok=True)
                cache_file.write_text(
                    json.dumps({"etag": etag, "body": data}, ensure_ascii=False),
                    encoding="utf-8",
                )
                print(f"200 {path} {query}", file=sys.stderr)
                return data
        except urllib.error.HTTPError as err:
            if err.code == 304 and cached is not None:
                print(f"304 {path} {query}", file=sys.stderr)
                return cached["body"]
            if err.code == 429:
                retry = err.headers.get("Retry-After", "10")
                try:
                    retry_sec = int(float(retry))
                except ValueError:
                    retry_sec = 10
                if retry_sec > 90:
                    raise SystemExit(
                        f"Rate limit exceeded with Retry-After={retry_sec}s. Run again later."
                    )
                print(f"429 {path} retry in {retry_sec}s", file=sys.stderr)
                time.sleep(retry_sec + 1)
            elif err.code >= 500 and attempts <= 3:
                wait = 2 ** attempts
                print(f"{err.code} {path} retry in {wait}s", file=sys.stderr)
                time.sleep(wait)
            else:
                detail = err.read().decode("utf-8", errors="replace")[:500]
                raise SystemExit(f"GenRank API error {err.code} on {path}: {detail}") from err
            if attempts > 6:
                raise SystemExit(f"Too many retries on {path}")
        except urllib.error.URLError as err:
            if attempts <= 3:
                time.sleep(2 ** attempts)
                continue
            raise SystemExit(f"Network error on {path}: {err.reason}") from err


def week_label(week_start: str) -> str:
    """GenRank's weekly edition label: ISO week of the Monday inside that Sunday-start week."""
    d = dt.date.fromisoformat(week_start) + dt.timedelta(days=1)
    iso = d.isocalendar()
    return f"{iso.year}-{iso.week:02d}"


def first_present(d: dict, *keys: str, default=None):
    for k in keys:
        if k in d and d[k] is not None:
            return d[k]
    return default


def build_snapshot() -> dict:
    runs = api_get("/runs", {"language": "ko"})
    models_res = api_get("/models", {"language": "ko"})

    runs_list = runs.get("runs", [])
    completed = [r for r in runs_list if r.get("status") == "completed"]
    if not completed:
        raise SystemExit("No completed Korean run yet.")
    current_run = completed[0]
    week_start = current_run["week_start"]
    previous_weeks = [r["week_start"] for r in completed if r["week_start"] < week_start]
    previous_week = previous_weeks[0] if previous_weeks else None

    models = []
    for m in models_res.get("models", []):
        mid = m["model_id"]
        models.append(
            {
                "id": mid,
                "name": m.get("name", mid),
                "short": MODEL_SHORT.get(mid, m.get("provider", mid)),
                "provider": m.get("provider"),
                "weight": m.get("weight"),
                "modelId": mid,
            }
        )

    questions = []
    citations = {}
    matrix_window = None
    methodology_version = runs.get("meta", {}).get("methodology_version")

    for cfg in CATEGORIES:
        key = cfg["categoryKey"]
        common = {"language": "ko"}
        rankings = api_get(f"/categories/{key}/rankings", {**common, "limit": "4"})
        matrix = api_get(f"/categories/{key}/matrix", {**common, "limit": "10"})
        cites = api_get(f"/categories/{key}/citations", {**common, "limit": "30", "urls": "0"})
        qres = api_get(f"/categories/{key}/questions", {**common, "limit": "8"})

        week_here = rankings.get("week_start") or week_start
        if week_here != week_start:
            # Keep the latest completed week consistent across all questions.
            rankings = api_get(
                f"/categories/{key}/rankings",
                {**common, "limit": "4", "week": week_start},
            )
            week_here = rankings.get("week_start") or week_start

        methodology_version = (
            rankings.get("methodology_version") or methodology_version or runs.get("meta", {}).get("methodology_version")
        )
        if matrix.get("window"):
            matrix_window = matrix["window"]

        matrix_by_id = {}
        for row in matrix.get("rows", []):
            cells = {}
            for cell in row.get("cells", []):
                cells[cell.get("model_id")] = {
                    "mentions": cell.get("mentions", 0),
                    "trials": cell.get("trials", 0),
                }
            matrix_by_id[row.get("id")] = cells
            if row.get("slug"):
                matrix_by_id[row.get("slug")] = cells

        options = []
        for r in rankings.get("rankings", [])[:4]:
            cells = matrix_by_id.get(r.get("id")) or {}
            options.append(
                {
                    "id": r.get("id"),
                    "slug": r.get("slug"),
                    "name": r.get("name"),
                    "rank": r.get("rank"),
                    "previousRank": r.get("previous_rank"),
                    "score": r.get("score"),
                    "cells": cells,
                }
            )

        q_by_slug = {q.get("slug"): q for q in qres.get("questions", []) if q.get("status") == "active"}
        sample_questions = []
        for slug in cfg.get("preferredQuestions", []):
            q = q_by_slug.get(slug)
            if q:
                sample_questions.append({"slug": q["slug"], "text": q["text"]})
        for q in qres.get("questions", []):
            if q.get("status") != "active" or len(sample_questions) >= 3:
                continue
            if all(x["slug"] != q["slug"] for x in sample_questions):
                sample_questions.append({"slug": q["slug"], "text": q["text"]})
        sample_questions = sample_questions[:3]

        questions.append(
            {
                "id": cfg["id"],
                "categoryKey": key,
                "categoryName": rankings.get("category", {}).get("name_ko") or key,
                "emoji": cfg["emoji"],
                "prompt": cfg["prompt"],
                "hint": cfg["hint"],
                "weekStart": week_here,
                "previousWeek": rankings.get("previous_week"),
                "totalRanked": rankings.get("total"),
                "options": options,
                "questions": sample_questions,
            }
        )

        cite_types = []
        for t in cites.get("types", []):
            by_model = {}
            for b in t.get("by_model", []):
                by_model[b.get("model_id")] = {
                    "responses": b.get("responses", 0),
                    "questions": b.get("questions", 0),
                    "answers": b.get("answers", 0),
                }
            cite_types.append({"type": t.get("type"), "byModel": by_model})
        cite_domains = []
        for d in cites.get("domains", []):
            by_model = {}
            for b in d.get("by_model", []):
                by_model[b.get("model_id")] = {
                    "responses": b.get("responses", 0),
                    "answers": b.get("answers", 0),
                }
            cite_domains.append(
                {
                    "domain": d.get("domain"),
                    "type": d.get("type"),
                    "responses": d.get("responses", 0),
                    "byModel": by_model,
                }
            )
        answers = [
            {
                "modelId": a.get("model_id"),
                "asked": a.get("asked", 0),
                "answers": a.get("answers", 0),
                "citedAnswers": a.get("cited_answers", 0),
            }
            for a in cites.get("answers", [])
        ]
        citations[key] = {
            "weekStart": cites.get("week_start"),
            "answers": answers,
            "types": cite_types,
            "domains": cite_domains,
        }

    return {
        "schemaVersion": 1,
        "attribution": "출처: GenRank.com",
        "sourceUrl": "https://www.genrank.com",
        "apiVersion": "v2",
        "language": "ko",
        "weekLabel": week_label(week_start),
        "weekStart": week_start,
        "previousWeekStart": previous_week,
        "methodologyVersion": methodology_version,
        "generatedAt": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "run": {
            "id": current_run.get("id"),
            "weekStart": week_start,
            "status": current_run.get("status"),
            "completedAt": current_run.get("completed_at"),
            "questionsTotal": current_run.get("questions_total"),
        },
        "matrixWindow": matrix_window,
        "models": models,
        "questions": questions,
        "citations": citations,
    }


def main() -> None:
    out_path = Path(os.environ.get("GENRANK_SNAPSHOT_OUT") or DEFAULT_OUT)
    snapshot = build_snapshot()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = out_path.with_suffix(out_path.suffix + ".tmp")
    tmp.write_text(json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(out_path)
    print(
        f"Wrote {out_path} | week {snapshot['weekLabel']} ({snapshot['weekStart']}) "
        f"| models {len(snapshot['models'])} | questions {len(snapshot['questions'])}",
        file=sys.stderr,
    )


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Reusable HTML-to-PDF Showcase QA Report Generator.

Uses Playwright (`display_header_footer=False`) with Chromium/Edge so generated PDFs have
clean A4 layout and zero local filesystem header/footer artifacts.
"""
import argparse
import html
import json
import os
import shutil
import subprocess
import tempfile
import time
from pathlib import Path

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sync_playwright = None


DEFAULT_BROWSER_PATHS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]


def find_browser(explicit: str | None) -> str:
    if explicit and os.path.exists(explicit):
        return explicit
    for cmd in ("msedge", "google-chrome", "chromium", "chromium-browser"):
        resolved = shutil.which(cmd)
        if resolved:
            return resolved
    for candidate in DEFAULT_BROWSER_PATHS:
        if os.path.exists(candidate):
            return candidate
    raise FileNotFoundError("No Chromium/Edge executable found for headless PDF printing.")


def badge_html(status: str) -> str:
    norm = status.upper().strip()
    if norm == "PASS":
        cls = "badge-pass"
    elif norm in ("ADVISORY", "WARN"):
        cls = "badge-advisory"
    else:
        cls = "badge-skip"
    return f'<span class="badge {cls} mono">{html.escape(norm)}</span>'


def render_report_html(template_text: str, report: dict) -> str:
    verdict = str(report.get("verdict", "PASS")).upper()
    verdict_class = "verdict-pass" if verdict == "PASS" else "verdict-advisory"

    kpis_html = "".join(
        f"""
        <div class="kpi-card">
          <div class="kpi-value mono">{html.escape(str(k.get("value", "")))}</div>
          <div class="kpi-label mono">{html.escape(str(k.get("label", "")))}</div>
          <div class="kpi-sub">{html.escape(str(k.get("sub", "")))}</div>
        </div>
        """
        for k in report.get("kpis", [])
    )

    tags_html = "".join(
        f'<span class="tag mono">{html.escape(str(t))}</span>'
        for t in report.get("stackTags", [])
    )

    rows_html = "".join(
        f"""
        <tr>
          <td class="mono" style="color:#475569;font-weight:600;">{html.escape(str(c.get("area", "")))}</td>
          <td style="font-weight:600;color:#0f172a;">{html.escape(str(c.get("check", "")))}</td>
          <td>{html.escape(str(c.get("evidence", "")))}</td>
          <td>{badge_html(str(c.get("status", "PASS")))}</td>
        </tr>
        """
        for c in report.get("checks", [])
    )

    viewports_html = ""
    for vp in report.get("viewports", []):
        items = "".join(
            f"<li><strong>{html.escape(str(k))}:</strong> {html.escape(str(v))}</li>"
            for k, v in vp.get("metrics", {}).items()
        )
        viewports_html += f"""
        <div class="vp-card">
          <div class="vp-header">
            <span class="vp-title mono">{html.escape(str(vp.get("name", "")))}</span>
            {badge_html(str(vp.get("status", "PASS")))}
          </div>
          <ul class="vp-list">{items}</ul>
        </div>
        """

    notes_html = "".join(
        f"<li>{html.escape(str(n))}</li>" for n in report.get("notes", [])
    )

    replacements = {
        "{{DOC_TITLE}}": html.escape(f"{report.get('projectName', 'QA Report')} — QA Sign-Off"),
        "{{DOC_ID}}": html.escape(str(report.get("docId", "QA-RPT-001"))),
        "{{AUDIT_DATE}}": html.escape(str(report.get("auditDate", ""))),
        "{{PROJECT_NAME}}": html.escape(str(report.get("projectName", ""))),
        "{{PROJECT_SUBTITLE}}": html.escape(str(report.get("subtitle", ""))),
        "{{VERDICT_CLASS}}": verdict_class,
        "{{VERDICT_TEXT}}": html.escape(str(report.get("verdictLabel", verdict))),
        "{{TARGET_LABEL}}": html.escape(str(report.get("target", ""))),
        "{{TARGET_VERSION}}": html.escape(str(report.get("version", ""))),
        "{{RUNNER_LABEL}}": html.escape(str(report.get("runner", "Playwright / Edge + CLI"))),
        "{{KPI_CARDS}}": kpis_html,
        "{{EXECUTIVE_SUMMARY}}": html.escape(str(report.get("summary", ""))),
        "{{STACK_TAGS}}": tags_html,
        "{{CHECK_ROWS}}": rows_html,
        "{{VIEWPORT_CARDS}}": viewports_html,
        "{{NOTES_LIST}}": notes_html,
    }

    output = template_text
    for token, val in replacements.items():
        output = output.replace(token, val)
    return output


def generate_via_cli_fallback(browser_exe: str, items: list[tuple[str, Path]]) -> None:
    with tempfile.TemporaryDirectory() as tmp_dir:
        for html_content, pdf_path in items:
            pdf_path.parent.mkdir(parents=True, exist_ok=True)
            tmp_html = Path(tmp_dir) / f"{pdf_path.stem}.html"
            tmp_html.write_text(html_content, encoding="utf-8")
            cmd = [
                browser_exe,
                "--headless",
                "--disable-gpu",
                "--no-sandbox",
                f"--print-to-pdf={str(pdf_path.resolve())}",
                "--no-pdf-header-footer",
                tmp_html.resolve().as_uri(),
            ]
            subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
            for _ in range(20):
                if pdf_path.exists() and pdf_path.stat().st_size > 1000:
                    break
                time.sleep(0.1)


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate QA Showcase PDF reports from JSON.")
    parser.add_argument("--input", required=True, help="JSON file containing a report object or list of reports.")
    parser.add_argument("--out-dir", required=True, help="Output directory for generated .pdf files.")
    parser.add_argument("--template", default=str(Path(__file__).with_name("template.html")), help="HTML template path.")
    parser.add_argument("--browser", default=None, help="Optional browser executable path.")
    args = parser.parse_args()

    browser_exe = find_browser(args.browser)
    template_text = Path(args.template).read_text(encoding="utf-8")
    raw = json.loads(Path(args.input).read_text(encoding="utf-8"))
    reports = raw if isinstance(raw, list) else [raw]

    out_dir = Path(args.out_dir)
    rendered_items: list[tuple[str, Path]] = []
    for rep in reports:
        filename = str(rep.get("filename") or f"{rep.get('id', 'qa-report')}.pdf")
        out_pdf = out_dir / filename
        out_pdf.parent.mkdir(parents=True, exist_ok=True)
        rendered_items.append((render_report_html(template_text, rep), out_pdf))

    if sync_playwright is not None:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=browser_exe, headless=True)
            try:
                page = browser.new_page()
                for html_content, out_pdf in rendered_items:
                    page.set_content(html_content, wait_until="load")
                    page.pdf(
                        path=str(out_pdf.resolve()),
                        format="A4",
                        print_background=True,
                        display_header_footer=False,
                        margin={"top": "10mm", "right": "11mm", "bottom": "10mm", "left": "11mm"},
                    )
            finally:
                browser.close()
    else:
        generate_via_cli_fallback(browser_exe, rendered_items)

    for _, out_pdf in rendered_items:
        print(f"Generated {out_pdf} ({out_pdf.stat().st_size / 1024.0:.1f} KiB)")


if __name__ == "__main__":
    main()

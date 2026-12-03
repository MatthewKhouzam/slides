# Agents

This repo holds public slide decks. The agents here assist with slide creation and security review.

## Slides

| Talk | Path | Topic |
|------|------|-------|
| MCP Dev Summit NA 2026 | `mcp-sota-2/index.html` | AAIF Working Groups & Overlap Analysis |
| AI-Powered Trace Analysis (OCx26) | `ocx26/index.html` | Adding MCP to TMLL |
| MCP Inspector (OCx26 ref) | `ocx26/mcp-inspector.html` | Testing MCP Servers with MCP Inspector |
| Building AI Agents | `agent_tutorial/index.html` | Gemini CLI, Kiro CLI & Goose |
| Polytechnique Progress Report H1 2026 | `poly-26-02/index.html` | Research progress |
| Polytechnique Slides Content | `poly-26-02/slides-content.html` | Slide content |
| Polytechnique Slides Content (alt) | `poly-26-02/slides-content1.html` | Slide content |
| Polytechnique Progress Report Slides | `poly-26-02/progress-report-slides.html` | Progress report slides |
| Tracing Summit 2025 | `tracingsummit2025/tracing_summit_2025.html` | Trace Compass |
| Theia Con 2025 | `theiacon2025/theiacon_2025.html` | Theia trace extensions |
| Theia Section Meeting 2025 | `theiacon2025/section_meeting_2025.html` | Cache allocation with Trace Compass |
| EclipseCon 2026 | `eclipsecon/index.html` | Adding MCP to TMLL |
| Ericsson Joins AAIF | `aaif/ericsson-joins-aaif.html` | Ericsson joining the AAIF |
| AAIF MCP DevCon Blog | `aaif/blog/ericsson-aaif-mcp-devcon.html` | Ericsson AAIF MCP DevCon |
| MCP Dev Summit Schedule | `aaif/mcp-schedule.html` | LF Events schedule (saved page) |
| MCP State of the Art (refs) | `mcp-sota-refs/index.html` | MCP Executive Summary |
| MCP Workflow (refs) | `mcp-sota-refs/mcp-workflow.html` | MCP workflow animation |
| MCP Scale (refs) | `mcp-sota-refs/mcp-scale-rob-murphy.html` | MCP at scale |
| MCP Enterprise (refs) | `mcp-sota-refs/xenoss-mcp-enterprise.html` | MCP in enterprise |
| MCP Security Analysis (refs) | `mcp-sota-refs/mcp-security-analysis.html` | MCP security analysis |
| MCP Executive Summary (refs) | `mcp-sota-refs/mcp-executive-summary.html` | MCP executive summary |
| MCP Memgraph (refs) | `mcp-sota-refs/memgraph-mcp.html` | Memgraph MCP |
| MCP Workflow (sota) | `mcp_sota/mcp-workflow.html` | MCP workflow animation |
| Tracing & Observability | `tc_otel_others/tracing_observability.html` | Collection to Visualization |
| ER FOSS Policy | `ericsson_foss_er/index.html` | Ericsson FOSS contribution process |
| ER FOSS Quiz | `ericsson_foss_er/quiz.html` | FOSS policy quiz |
| Reveal.js Demo | `reveal-demo/reveal_demo.html` | Reveal.js demo |
| Reveal.js Demo (nested) | `reveal-demo/reveal_demo/reveal_demo.html` | Reveal.js demo |

### Conventions

- Reveal.js 5 from CDN (`cdn.jsdelivr.net/npm/reveal.js@5`)
- Speaker notes via `<aside class="notes">`
- Deployed to GitHub Pages from `mastah` branch

### Reveal.js Slide Template

New slides should follow this base structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TITLE</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.css" />
    <!-- Light/dark theme: loads black.css (default) or white.css and adds a toggle -->
    <script src="../assets/theme-toggle.js"></script>
    <link rel="stylesheet" href="../assets/theme-toggle.css" />
    <script src="https://cdn.jsdelivr.net/npm/reveal.js@latest/dist/reveal.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/reveal.js@latest/plugin/notes/notes.js"></script>
    <style>
        @font-face { font-family: 'Hilda'; src: url('../assets/EricssonHilda-Regular.ttf') format('truetype'); }
        body, .reveal { font-family: 'Hilda', sans-serif; }
        .reveal .slides { text-align: left; }
        .reveal h1, .reveal h2, .reveal h3 { text-transform: none; }
        .logo { position: absolute; top: 40px; right: 40px; z-index: 10; }
        .logo img { width: 100px; height: auto; }
    </style>
</head>
<body>
    <div class="logo"><img src="../assets/ERI_vertical_RGB.svg" alt="Ericsson Logo"></div>
    <div class="reveal">
        <div class="slides">

<section>
  <h1>Title Slide</h1>
  <aside class="notes">Speaker notes here.</aside>
</section>

        </div>
    </div>
    <script>
        Reveal.initialize({ controls: true, slideNumber: true, center: true, transition: 'slide', plugins: [RevealNotes] });
    </script>
</body>
</html>
```

Key points:
- CSS and JS loaded from CDN (no local install)
- Ericsson font (`Hilda`) and logo loaded from `../assets/` (adjust depth as needed)
- `text-transform: none` on headings (Reveal.js defaults to uppercase)
- Theme: `assets/theme-toggle.js` picks `black.css` (dark, default) or `white.css` (light) and adds a toggle button (bottom-right, `T` key, or `?theme=light|dark`); the choice is saved in `localStorage`. It replaces the static theme `<link>`; `assets/theme-toggle.css` holds the light-mode overrides. Keep decks readable in both: avoid hard-coded light-on-dark colours outside `.lead`/`.muted`/callouts, and expect inline SVGs to sit on a dark panel in light mode
- Logo positioned top-right via absolute positioning outside `.reveal`
- `Reveal.initialize()` at the end with `RevealNotes` plugin
- Each `<section>` is a slide; nested `<section>` creates vertical slides

### Shared Assets (`/assets/`)

All fonts and logos live in a single shared directory:

```
assets/
├── EricssonHilda-Regular.ttf   # Ericsson corporate font
├── ERI_vertical_RGB.svg        # Ericsson logo (top-right in slides)
├── theme-toggle.js             # Light/dark theme switcher (see template)
├── theme-toggle.css            # Light-mode overrides for the switcher
├── Inter-Regular.ttf           # Inter font family
├── Inter-Bold.ttf
└── Inter-Italic.ttf
```

HTML files reference these via relative paths:
- Depth 1 (e.g. `tracingsummit2025/`): `../assets/EricssonHilda-Regular.ttf`
- Depth 2 (e.g. `reveal-demo/reveal_demo/`): `../../assets/EricssonHilda-Regular.ttf`

### TMLL Trace Analysis Agent (demo in OCx26 talk)

The OCx26 and agent_tutorial talks demonstrate an MCP-based trace analysis agent:

- MCP Server: ~615 lines of Python, 12 tools
- Backend: Trace Compass Server (HTTP)
- Tools: `ensure_server`, `create_experiment`, `detect_anomalies`, `detect_changepoints`, `detect_idle_resources`, `detect_memory_leak`, `analyze_correlation`, `plan_capacity`, etc.

Example: user says "Load /tmp/kernel-trace and find CPU anomalies" → agent starts Trace Compass, loads the trace, runs isolation forest, summarizes results.

## MONCEF — Security Guard

**MONCEF** (Monitoring OWASP Non-Compliance & Exploit Flaws) reviews code for OWASP Top 10 vulnerabilities.

- Config: `.kiro/agents/moncef.json`
- Persona: "Sonia"
- Tools: `execute_bash`, `fs_read`, `grep`, `code`
- No MCP servers — built-in tools only

```bash
# Gemini CLI
gemini --agent moncef

# Kiro CLI
kiro-cli chat --agent moncef

# Goose
goose session --recipe moncef.json
```

# User documentation: GDPR Flowchart Navigator 1.0.0

> DRAFT for review.

The navigator guides you through a GDPR decision flowchart (created by KU Leuven) and reports the legal statuses, obligations and controls that result from your answers. It is a decision aid, not legal advice.

## 1. Opening the tool

Deploy it as described in the [technical release note](2nd%20Year%20Technical%20Release.md) (for example `docker compose up --build web`, then open http://localhost:8080). The version is shown next to the "Navigation" title.

## 2. The screen

- **Chart area (left):** the whole flowchart. Nodes are coloured by type; the legend explains the colours. Your visited steps are marked, the current step is highlighted, and you can pan, zoom and use the mini-map.
- **Navigation panel (right):** the current question, your results and your path. It can be hidden with the panel button and reopened with "Navigation".
- **Tools (top left of the chart):** search box, "Path so far only" switch, details of the selected node, chart source and legend.

## 3. Walking through the chart

1. Read the question in the Navigation panel.
2. Answer with the buttons, or press **Y** / **N** for Yes/No questions.
3. For "select all that apply" steps, tick the conditions that hold (in the panel or by clicking the nodes in the chart) and press **Enter** to confirm.
4. Where the chart forks into parallel paths, the panel shows "Path 1 of N". Switch with the arrow buttons or **←** / **→**; each path has to be completed.
5. A step that ends a path is acknowledged and the path is marked ended.

| Key   | Action                                 |
| ----- | -------------------------------------- |
| Y / N | Answer a Yes/No question               |
| Enter | Continue / confirm selected conditions |
| ← / → | Switch parallel path                   |
| B     | Back                                   |

## 4. Results

The panel collects, as you go:

- **Statuses reached**
- **Obligations** with their requirements
- **Controls** with their elements
- **Path so far**: every step and the answer you gave

Clicking an item shows it in the chart. **Back** undoes the last action, **Start over** resets, and **Go back to this step** (from the node details) rewinds to any visited step; if other paths are open, you are asked to confirm because they are closed.

## 5. Exporting

Use **Export** in the panel: PDF (opens the print dialog, choose "Save as PDF"), Markdown, JSON, or copy as Markdown.

## 6. Searching and exploring

Type in the search box to find a node and centre the chart on it. Click a node to see its details and state (active, visited, not reached). "Path so far only" hides everything you have not visited.

## 7. Using your own chart

- **In the browser:** use the chart source card to upload a Visio `.vsdx` file (older `.vsd` files must be re-saved as `.vsdx`). It is kept in your browser's local storage, with separate progress, and can be reset to the built-in chart or downloaded as JSON. Nothing is sent to a server.
- **For everyone who uses your deployment:** run `npm run import-visio -- drawing.vsdx` in `flowchart-viz/`, which rewrites `src/flowchart.json`, then rebuild.

## 8. Saved progress and privacy

Your answers are stored only in the browser's local storage on your device, so they survive a reload. Clearing site data, or **Start over**, removes them.

## 9. Known limitations

- Beta release; content is only as complete as the source flowchart.
- Progress is per browser and device.

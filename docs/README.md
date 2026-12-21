# GDPR Flowchart Navigator (flowchart-viz) 1.0.0

> DRAFT for review. Items marked `[TO FILL]` need your input. Headings follow a proposed catalogue layout; replace with the official template if one exists.

## Overview
An interactive web tool that turns a GDPR decision flowchart into a guided walk-through. Users answer questions step by step and the tool collects the legal statuses reached, the obligations that apply and the controls to put in place. The chart is also drawn as a full flowchart that highlights the path taken.

The GDPR decision tree content was created by **KU Leuven (KUL)**. This tool (visualisation, navigation and Visio import) was developed by the **University of Milano-Bicocca, Unimib-DatAI lab**.

## Features
- Step-by-step navigation: Yes/No questions, "select all that apply" conditions, and parallel paths that can be followed one at a time.
- Automatic layout of the whole flowchart (ELK layered, orthogonal edges), colour-coded by node type, with legend, mini-map, search and a "path so far only" view.
- Live results: statuses reached, obligations (with their requirements), controls, and the path taken.
- Back, start over, and jump back to any visited step; keyboard shortcuts (Y / N / Enter / arrows / B).
- Export of results as PDF (print), Markdown, JSON or clipboard.
- Load your own chart from a Visio `.vsdx` file (kept in the browser) or regenerate the built-in one with `npm run import-visio`.
- Progress is saved in the browser and survives a reload.

## Who it is for
Data protection officers, legal and compliance staff, researchers and developers who need to work out which GDPR obligations apply to a given situation.

## Status
Beta, version 1.0.0 (first release; no previous version).

## Deployment
No public instance is provided; the tool is available to deploy.

```bash
# Docker (serves the app on http://localhost:8080)
cd flowchart-viz
docker compose up --build web

# or without Docker (Node 20+)
cd flowchart-viz
npm ci
npm run dev        # development server
npm run build      # static site in dist/, serve with any web server
```

Full instructions: [2nd Year Technical Release](2nd%20Year%20Technical%20Release.md).

## Documentation
- [User documentation](User%20documentation.md)
- [2nd Year Technical Release](2nd%20Year%20Technical%20Release.md)
- [2nd Year Release Summary](2nd%20Year%20Release%20Summary.md)

## Source code and repository
https://github.com/Blowdire/flowchart-gdpr (tool in the `flowchart-viz/` folder).

## Screenshots
`[TO FILL]` Add images to `docs/images/` and reference them here, e.g. `![Navigator](images/navigator.png)`.

## Licence
`[TO FILL]` No licence file is present in the repository.

## Contact
University of Milano-Bicocca, Unimib-DatAI lab, `[TO FILL: contact link or email]`.

## Acknowledgements
The development and integration of this tool was funded by the DataPACT project, EC Horizon Europe Grant Agreement No. 101189771 (https://cordis.europa.eu/project/id/101189771)

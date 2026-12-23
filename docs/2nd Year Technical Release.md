### GDPR Flowchart Navigator

- Release date: 2026-12-23
- Repository: https://github.com/DATAPACT/flowchart-gdpr
- Release/tag: https://github.com/DATAPACT/flowchart-gdpr/releases/tag/v1.0.0
- Release owner/contact: University of Milano-Bicocca, [Unimib-DatAI lab](https://datai.disco.unimib.it/contact/)
- Status: beta

### Summary

First release of the GDPR Flowchart Navigator. It lets users walk through a GDPR decision flowchart (created by KU Leuven) question by question and get the statuses, obligations and controls that apply. Compliance staff, researchers and developers can benefit by using this tool.

### Tool update

All capabilities are new in this release:

- Interactive step-by-step navigation with Yes/No answers, multi-condition steps and parallel paths.
- Full flowchart drawn with automatic layout, colour by node type, search, mini-map, "path so far only" view.
- Results panel: statuses, obligations, controls, path; export to PDF, Markdown, JSON.
- Back, start over, jump to a visited step, keyboard shortcuts, progress saved in the browser.
- Visio `.vsdx` import, in the browser or with `npm run import-visio`.
- Docker image.

### Requirements and compatibility

- Supported platforms/runtimes: any modern desktop or mobile browser; build needs Node.js 20; Docker is optional.
- Dependencies/integrations: React 19, @xyflow/react 12, Ant Design 6, elkjs 0.12, Vite 6 (see `frontend/package.json`). No external services.
- Compatibility with previous versions: N/A.
- Known limitations: beta; progress is stored per browser; legal content equals the source chart; no authentication.

### Upgrade and migration

No previous version; no migration needed.

### Installation and deployment

Docker (serves on http://localhost:8080):

```bash
git clone https://github.com/DATAPACT/flowchart-gdpr.git
cd flowchart-gdpr/frontend
docker compose up --build web
```

Or build only the image: `docker build --target web -t frontend .` then `docker run -p 8080:80 frontend`.

Without Docker (Node 20):

```bash
cd flowchart-gdpr/frontend
npm ci
npm run dev       # development server
BASE_PATH=/ npm run build   # static files in dist/; serve them at the root of any web server
npm test          # test suite
```

The build uses `BASE_PATH` (default `/flowchart-gdpr/`, for GitHub Pages); the commands above and the Docker image set `BASE_PATH=/` to serve from a site root.

Changing the chart: `npm run import-visio -- drawing.vsdx`, then rebuild.

### Security, privacy, and data handling

The app is a static site: all processing happens in the user's browser. Answers and any uploaded `.vsdx` chart are kept in the browser's local storage on the user's device and are not sent anywhere; the app makes no calls to external services. Operators deploying it only need to serve static files and may add HTTPS and access control in front of it as required.

### Documentation

- Tool description: [docs/README.md](README.md)
- User guide: [User documentation](User%20documentation.md)
- API/technical reference: N/A yet

## Acknowledgements

The development and integration of this tool was funded by the DataPACT project, EC Horizon Europe Grant Agreement No. 101189771 (https://cordis.europa.eu/project/id/101189771)

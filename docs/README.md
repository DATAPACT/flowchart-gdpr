# GDPR Flowchart Navigator

## Overview

An interactive web tool that turns a GDPR decision flowchart into a guided walk-through. Users answer questions step by step and the tool collects the legal statuses reached, the obligations that apply and the controls to put in place. The chart is also drawn as a full flowchart that highlights the path taken.

The GDPR decision tree content was created by **KU Leuven (KUL)**. This tool (visualisation, navigation and Visio import) was developed by the **University of Milano-Bicocca, Unimib-DatAI lab**.

## Features

- Step-by-step navigation: Yes/No questions, conditions, and parallel paths that can be followed one at a time.
- Live results: statuses reached, obligations (with their requirements), controls, and the path taken.
- Export of results as PDF (print), Markdown, JSON or clipboard.
- Load your own chart from a Visio `.vsdx` file (kept in the browser) or regenerate the built-in one with `npm run import-visio`.
- Progress is saved in the browser and survives a reload.

## Who it is for

Data protection officers, legal and compliance staff, researchers and developers who need to work out which GDPR obligations apply to a given situation.

## Status

Beta, version 1.0.0.

## Deployment

```bash
# Docker (serves the app on http://localhost:8080)
cd frontend
docker compose up --build web

# or without Docker (Node 20+)
cd frontend
npm ci
npm run dev        # development server
BASE_PATH=/ npm run build   # static site in dist/, serve it at the root of any web server
```

Full instructions: [2nd Year Technical Release](2nd%20Year%20Technical%20Release.md).

## Documentation

- [User documentation](User%20documentation.md)
- [2nd Year Technical Release](2nd%20Year%20Technical%20Release.md)
- [2nd Year Release Summary](2nd%20Year%20Release%20Summary.md)

## Source code and repository

https://github.com/Blowdire/flowchart-gdpr (tool in the `frontend/` folder).

## Screenshots

**Guided walk-through:** the active question is highlighted on the chart and can be answered directly on it.

![Flowchart with the first question highlighted](images/main%20view.png)

**End of a path:** the chart highlights the route taken, while the navigation panel shows the obligation reached and the statuses collected.

![Highlighted path ending in an obligation, with the navigation panel](images/path%20end.png)

**Collected results:** obligations and their requirements.

<img src="images/collected%20info.png" alt="List of obligations and their requirements" width="400">

## Licence

The source code is released under [MIT No Attribution (MIT-0)](../LICENSE): use, modify and redistribute it for any purpose, with no attribution required.

## Contact

University of Milano-Bicocca, Unimib-DatAI lab, [Unimib-DatAI lab](https://datai.disco.unimib.it/contact/).

## Acknowledgements

The development and integration of this tool was funded by the DataPACT project, EC Horizon Europe Grant Agreement No. 101189771 (https://cordis.europa.eu/project/id/101189771)

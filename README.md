# Apertura

**Astronomical photometry for DSLR and one-shot colour cameras.**

Apertura is a desktop application for astronomical photometry, designed to make scientific measurements more accessible to amateur astronomers, students and educators. The project began as a personal effort to address the fragmented workflows and technical complexity of DSLR photometry by bringing camera characterization, photometric analysis, quality assessment and scientific reporting into a single application.

[Website and user documentation](https://h1ckstead.github.io/apertura/)

## Download

**Current version: 0.1.0 RC1**

| Platform | Download |
| --- | --- |
| Windows x64 | [Installer](https://github.com/h1ckstead/apertura/releases/download/v0.1.0rc1/Apertura-0.1.0rc1-Installer.zip) |
| Windows x64 | [Portable](https://github.com/h1ckstead/apertura/releases/download/v0.1.0rc1/Apertura-0.1.0rc1-Portable.zip) |
| macOS — Intel and Apple silicon | [Disk image](https://github.com/h1ckstead/apertura/releases/download/v0.1.0rc1/Apertura-0.1.0rc1.dmg) |

[Release notes and checksums](https://github.com/h1ckstead/apertura/releases/tag/v0.1.0rc1) · [All releases](https://github.com/h1ckstead/apertura/releases)

### System requirements

- Windows 10 (22H2) or Windows 11, x64. The portable version requires Microsoft Edge WebView2 Runtime and .NET Framework 4.8 or later.
- macOS Monterey 12.3 or later, Intel or Apple silicon.

Apertura is distributed without a recognised developer certificate, so your operating system may display a security warning during installation or first launch. Installation instructions are included with the downloads.

## Features

- **Camera characterization** — Measure gain, read noise, dark current, linearity and clipping limits from RAW images.
- **Target management** — Import AAVSO reference charts, evaluate reference stars and export aperture lists.
- **Photometric analysis** — Perform ensemble differential photometry using measurements imported from AstroImageJ.
- **Quality assessment** — Evaluate photometric results through uncertainty estimates, diagnostic reports and interactive plots.
- **Observation management** — Organize observations, analysis results and scientific notes.
- **Scientific reporting** — Export observations in AAVSO format and maintain reporting history.

## Development status

Apertura is under active development, with version 0.1.0 RC1 being the first public release candidate. Image calibration, plate solving and aperture photometry are not yet implemented and currently require external applications such as Siril and AstroImageJ. Feedback, suggestions and bug reports are welcome through the [issue tracker](https://github.com/h1ckstead/apertura/issues).

## Privacy and data ownership

Apertura requires no account and collects no telemetry or usage statistics. All scientific data is stored locally in a working directory of your choice, allowing you to inspect, copy, back up and synchronize your files independently of Apertura.

## Licensing

Apertura is proprietary software distributed free of charge for personal, educational, scientific, professional and commercial use. The applicable licensing terms are provided in the [End User License Agreement](LICENSE.txt) and [third-party notices](THIRD_PARTY_NOTICES.txt).

**Copyright © 2026 Viktoryia Lazarava. All rights reserved.**

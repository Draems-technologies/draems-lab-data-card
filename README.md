# Draems Bio & Laboratory Data Card

Describe file counts and storage formats for an approved de-identified export. Use the questions alone when no export can be inspected.

[Download the offline edition](https://github.com/Draems-technologies/draems-lab-data-card/releases/latest/download/draems-lab.zip) · [Partner guide](docs/draems-lab-data-card-for-data-partners.md) · [Releases and checksums](https://github.com/Draems-technologies/draems-lab-data-card/releases)

## Use the offline reader

Extract the ZIP and open **index.html**. Once you open the page, the reader works offline. You can answer the questions directly or select an approved copy of a folder. Review the scope and measurements before exporting a card.

## Install the skill

Download the versioned `.tar.gz` and `SHA256SUMS` from the same release. Verify the archive and extract it under your agent’s skills directory. From a checkout, the complete installable folder is [skills/draems-lab-data-card](skills/draems-lab-data-card). See [SKILL.md](skills/draems-lab-data-card/SKILL.md) and the [measurement guide](skills/draems-lab-data-card/references/measurements.md).

## Build and test

Use Node.js 24, Python 3 and Git 2.40 or later. From the repository root run the following.

```sh
./scripts/check.sh
./scripts/build_release.sh
```

The check installs locked dependencies, tests synthetic inputs and rebuilds the offline page. The release script packages the committed skill directory under `dist/`. Supply a matching Draems portal ZIP as its optional argument to verify and include that file in the release checksums.

[Security and privacy](SECURITY.md) · [Licenses and attribution](LICENSE)

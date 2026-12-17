# Bio and laboratory measurements

Describe file counts and storage formats for an approved de-identified export. Use the questions alone when no export can be inspected.

Keep identifiers and sensitive sample details out of the report. Use the format counts to describe storage. The reader can check selected binary signatures, including TIFF and DICOM. It does not interpret images or scientific data. File counts cannot establish a subject count, record linkage or permission for reuse. Review the reporting scope for small groups before sharing.

## Local inventory

Open the offline reader in [assets/index.html](../assets/index.html) to answer questions without providing files. For directory analysis from the command line, run the following from the skill folder with Node.js 24. Dependency installation may need network access. The inventory runs locally.

```sh
npm ci --ignore-scripts
node scripts/inventory.mjs lab /path/to/approved-copy /path/to/separate/inventory.json
```

Choose an existing output directory and a new filename. The default counts files and sizes. Add `--hash` to read file bytes for exact duplicate counts or `--full` for supported archive and document analysis. Use either option only when content access is approved.

Open the inventory under **Inspect files** in the offline reader. Check the selection scope, skipped and unreadable files, partial reads, and the difference between archive members and files on disk. A missing measurement stays unknown. Review the card and save `spec.json` separately from the input folder.

## Synthetic test

The synthetic TIFF marker exercises format detection without including a real image or record. The [fixture](../assets/examples/files.synthetic.json) maps names to synthetic contents. Byte arrays represent binary markers.

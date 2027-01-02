# downloads-cleaner-cli

A fast, zero-dependency cross-platform CLI utility built with native Node.js modules to organize your `Downloads` folder, detect exact file duplicates via streaming SHA-256 hashing, and clean up forgotten installers and archives.

## Features

- **Smart Categorization:** Automatically sorts files into 11+ folders (`Images`, `Documents`, `Books`, `Archives`, `Installers`, `Video`, `Audio`, `Design`, `Fonts`, `Torrents`, `Code`, and `Other`).
- **Safe File Handling:** Never overwrites existing files—automatically appends incremental suffixes like `file (1).ext`, `file (2).ext`.
- **Ignore Filters:** Skips subdirectories, OS metadata (`desktop.ini`, `.DS_Store`, `Thumbs.db`), and active browser downloads (`.crdownload`, `.part`, `.tmp`).
- **Two-Stage Duplicate Detection:**
  1. Groups files by byte size (`fs/promises.stat`) to filter out unique sizes immediately.
  2. Computes **SHA-256** hashes via `fs.createReadStream` and `crypto.createHash` only for size-matched candidates, keeping RAM usage minimal even on multi-gigabyte files.
- **Stale File Cleanup:** Detects installers and archives older than 30 days and calculates reclaimable disk space.
- **Dry-Run & Interactive Prompts:** Preview all planned actions safely with `--dry-run` and confirm every file deletion interactively (`y/N`).

## Requirements

- **Node.js** `v20.0.0` or higher (uses built-in `node:` modules only; zero external dependencies).

## Installation

```bash
git clone https://github.com/cr1stalzxc/downloads-cleaner-cli.git
cd downloads-cleaner-cli
```

## Usage

### 1. Preview actions without modifying files (recommended first run)
```bash
node src/index.js --dry-run
```

### 2. Clean the default `Downloads` directory
```bash
node src/index.js
```

### 3. Target a custom directory
```bash
node src/index.js --path ./path/to/folder
node src/index.js --dry-run --path ./path/to/folder
```

### 4. Run unit tests
```bash
npm test
```

## Example Output

```text
Target directory: "C:\Users\User\Downloads". DryRun: On.
Moving photo.jpg to Images.
Moving setup.exe to Installers.
Original: C:\Users\User\Downloads\Documents\report.pdf
C:\Users\User\Downloads\Documents\report (1).pdf
Found 1 duplicate(s) (2.45 MB can be freed).
old-installer.exe (148.20 MB)
Found 1 old file(s) (148.20 MB can be freed).
```

## Project Structure

```text
downloads-cleaner-cli/
├── src/
│   ├── config/
│   │   └── categories.js      # File extensions mapping and ignore lists
│   ├── services/
│   │   ├── deduplicator.js    # Recursive file collector & SHA-256 duplicate finder
│   │   ├── sorter.js          # Category sorting with dry-run support
│   │   └── stats.js           # Byte formatting & stale files (>30 days) scanner
│   ├── utils/
│   │   ├── fileHelper.js      # Category lookup & non-overwriting path generator
│   │   └── prompt.js          # Interactive CLI confirmation via readline/promises
│   └── index.js               # CLI entry point & argument parser
├── test/
│   └── cleaner.test.js        # Automated unit tests using node:test
└── package.json
```

## License

MIT

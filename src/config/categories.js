export const CATEGORIES = {
  Images: [
    '.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.bmp', '.ico',
    '.tiff', '.tif', '.heic', '.heif', '.avif', '.raw', '.cr2', '.nef',
    '.arw', '.dng', '.jfif', '.jp2', '.tga', '.dds',
  ],
  Documents: [
    '.pdf', '.docx', '.doc', '.docm', '.dotx', '.xlsx', '.xls', '.xlsm',
    '.xlsb', '.pptx', '.ppt', '.pptm', '.txt', '.md', '.csv', '.tsv',
    '.rtf', '.odt', '.ods', '.odp', '.odg', '.pages', '.numbers', '.key',
    '.tex', '.log', '.wps', '.djvu',
  ],
  Books: [
    '.epub', '.fb2', '.mobi', '.azw', '.azw3', '.ibooks', '.lit', '.lrf',
  ],
  Archives: [
    '.zip', '.rar', '.7z', '.tar', '.gz', '.tgz', '.bz2', '.xz', '.zst',
    '.lz', '.lzma', '.cab', '.arj', '.ace', '.jar', '.war', '.pak',
  ],
  Installers: [
    '.exe', '.msi', '.msix', '.appx', '.iso', '.img', '.dmg', '.pkg',
    '.deb', '.rpm', '.appimage', '.apk', '.aab', '.ipa', '.xapk', '.bin',
  ],
  Video: [
    '.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv', '.webm', '.m4v',
    '.mpg', '.mpeg', '.3gp', '.3g2', '.vob', '.ogv', '.mts', '.m2ts',
  ],
  Audio: [
    '.mp3', '.wav', '.flac', '.ogg', '.aac', '.wma', '.m4a', '.opus',
    '.aiff', '.alac', '.mid', '.midi', '.amr', '.ac3', '.dts',
  ],
  Design: [
    '.psd', '.ai', '.eps', '.cdr', '.fig', '.sketch', '.xd', '.indd',
    '.blend', '.obj', '.fbx', '.stl', '.3ds', '.max', '.c4d', '.dwg', '.dxf',
  ],
  Fonts: [
    '.ttf', '.otf', '.woff', '.woff2', '.eot', '.fon',
  ],
  Torrents: [
    '.torrent',
  ],
  Code: [
    '.js', '.mjs', '.cjs', '.ts', '.mts', '.cts', '.jsx', '.tsx',
    '.html', '.htm', '.css', '.scss', '.sass', '.less', '.vue', '.svelte',
    '.py', '.pyw', '.ipynb', '.java', '.kt', '.kts', '.c', '.cpp', '.cc',
    '.h', '.hpp', '.cs', '.go', '.rs', '.php', '.rb', '.swift', '.dart',
    '.lua', '.r', '.pl', '.scala', '.groovy', '.gradle',
    '.ps1', '.psm1', '.sh', '.bash', '.zsh', '.fish', '.bat', '.cmd',
    '.json', '.jsonc', '.json5', '.yaml', '.yml', '.toml', '.xml', '.ini',
    '.cfg', '.conf', '.env', '.sql', '.db', '.sqlite', '.sqlite3',
  ],
};

export const DEFAULT_CATEGORY = 'Other';

export const IGNORED_FILES = new Set([
  'desktop.ini',
  '.DS_Store',
  'Thumbs.db',
]);

export const IGNORED_EXTENSIONS = new Set([
  '.crdownload',  
  '.part',
  '.tmp',
]);
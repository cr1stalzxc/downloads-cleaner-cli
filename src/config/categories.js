export const CATEGORIES = {
  Images: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.bmp', '.ico'],
  Documents: ['.pdf', '.docx', '.doc', '.xlsx', '.xls', '.pptx', '.txt', '.md', '.csv'],
  Archives: ['.zip', '.rar', '.7z', '.tar', '.gz'],
  Installers: ['.exe', '.msi', '.iso', '.dmg'],
  Media: ['.mp4', '.mkv', '.avi', '.mov', '.mp3', '.wav', '.flac', '.ogg'],
  Code: [
  '.js', '.mjs', '.cjs', '.ts', '.mts', '.cts', '.jsx', '.tsx',
  '.html', '.htm', '.css', '.scss', '.sass', '.less', '.vue', '.svelte',
  '.py', '.pyw', '.java', '.kt', '.kts', '.c', '.cpp', '.h', '.hpp',
  '.cs', '.go', '.rs', '.php', '.rb', '.swift', '.dart', '.lua',
  '.ps1', '.sh', '.bash', '.zsh', '.bat', '.cmd',
  '.json', '.jsonc', '.yaml', '.yml', '.toml', '.xml', '.ini', '.env', '.sql',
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
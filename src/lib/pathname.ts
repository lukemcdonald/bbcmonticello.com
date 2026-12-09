export function normalizePath(path: string): string {
  const withoutFile = path.replace(/\.html$/u, '')
  const withoutIndex = withoutFile.replace(/\/index$/u, '')
  const withoutSlash = withoutIndex.replace(/\/$/u, '')

  return withoutSlash || '/'
}

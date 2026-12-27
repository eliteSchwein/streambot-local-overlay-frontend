/** The name of this page in the connection list of the bot: `/screen.html` and `/screen` are `overlay-screen`. */
export function getConnectionName(pathname: string): string {
    const page = decodePath(pathname)
        .replace(/^\/+|\/+$/g, "")
        .replace(/\.html$/i, "")

    return `overlay-${page || "index"}`
}

function decodePath(pathname: string): string {
    try {
        return decodeURIComponent(pathname)
    } catch {
        // A stray "%" in the URL: the raw path is still a usable name.
        return pathname
    }
}

import { createServer } from "node:http"
import { createReadStream } from "node:fs"
import { stat } from "node:fs/promises"
import { resolve, sep, extname } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../public/", import.meta.url)).replace(/[\\/]$/, "")
const types = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json", ".svg":"image/svg+xml", ".png":"image/png", ".ico":"image/x-icon", ".woff2":"font/woff2" }
async function isFile(p) { return (await stat(p).catch(() => null))?.isFile() }
const port = Number(process.env.PORT || 8080)
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname)
    const base = resolve(root, "." + pathname)
    if (base !== root && !base.startsWith(root + sep)) { res.writeHead(403); res.end(); return }
    let file
    for (const candidate of [base, resolve(base,"index.html"), base + ".html"]) {
      if (await isFile(candidate)) { file = candidate; break }
    }
    if (!file) { res.writeHead(404,{"Content-Type":"text/html; charset=utf-8"}); res.end("Page not found"); return }
    if (file === resolve(base,"index.html") && !pathname.endsWith("/")) {
      res.writeHead(301,{Location: pathname + "/"}); res.end(); return
    }
    res.setHeader("Content-Type", types[extname(file)] || "application/octet-stream")
    createReadStream(file).pipe(res)
  } catch { res.writeHead(400); res.end("Invalid request") }
}).listen(port,"127.0.0.1",() => console.log("PM 6:06 Wiki: http://localhost:"+port))

import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"

function gitValue(args, fallback) {
  try { return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || fallback } catch { return fallback }
}

const { version } = JSON.parse(readFileSync("package.json", "utf8"))
const info = {
  branch:
    process.env.GITHUB_HEAD_REF ||
    process.env.GITHUB_REF_NAME ||
    gitValue(["branch", "--show-current"], "local"),
  commit:
    process.env.GITHUB_SHA ||
    gitValue(["rev-parse", "HEAD"], "source-archive"),
  quartzVersion: version,
  builtAt: new Date().toISOString(),
}
writeFileSync("public/build-info.json", `${JSON.stringify(info, null, 2)}\n`)
console.log(`Built Quartz ${version} from ${info.branch}@${info.commit}`)

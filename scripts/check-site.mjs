#!/usr/bin/env node
// Offline validation for awesome-lee2277 static pages (index.html, mcp-config.html, README.md).
// Pass --online to also compare SERVERS versions against live GitHub latest releases.

import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const online = process.argv.includes('--online')

// 1. Validate local href/src links in index.html and mcp-config.html
for (const page of ['index.html', 'mcp-config.html']) {
  const html = fs.readFileSync(path.join(root, page), 'utf8')
  const refs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)]
    .map((m) => m[1])
    .filter((u) => !/^(https?:|data:|#|mailto:)/i.test(u))
  for (const r of refs) {
    const clean = r.split(/[?#]/)[0]
    if (!clean) continue
    const target = path.join(root, clean)
    assert.ok(fs.existsSync(target), `${page} broken local link: ${r}`)
  }
  // Ensure no stale dsh- prefix links remain for the 9 renamed repos
  for (const old of ['dsh-skill-index', 'dsh-repo-audit', 'dsh-miniapp-audit', 'dsh-zip-verify', 'dsh-aigc-label', 'dsh-font-subset', 'dsh-resolve', 'dsh-project-tools', 'dsh-tool-gate']) {
    assert.ok(!html.includes(`Lee2277-t/${old}`), `${page} still links to old repo Lee2277-t/${old}`)
  }
}

// 2. Parse inline script of mcp-config.html and validate SERVERS array
const mcpHtml = fs.readFileSync(path.join(root, 'mcp-config.html'), 'utf8')
const scriptMatch = /<script>([\s\S]*?)<\/script>/i.exec(mcpHtml)
assert.ok(scriptMatch, 'mcp-config.html missing inline script')
const serversMatch = /const SERVERS = (\[[\s\S]*?\n\]);/.exec(scriptMatch[1])
assert.ok(serversMatch, 'mcp-config.html missing SERVERS array')

// Test the real browser helpers, not a stub that hides path/escaping regressions.
const helpers = scriptMatch[1].slice(scriptMatch[1].indexOf('function join('), scriptMatch[1].indexOf('function render('))
assert.ok(helpers.includes('function tomlStr('), 'mcp-config.html missing config helpers')
const sandbox = {}
vm.runInNewContext(helpers, sandbox, { timeout: 1000 })
const servers = vm.runInNewContext(serversMatch[1], sandbox, { timeout: 1000 })
assert.equal(sandbox.join('   ', 'repo/bin/mcp-server.mjs'), '/path/to/tools/repo/bin/mcp-server.mjs', 'blank path should use the displayed placeholder')
assert.equal(sandbox.join('/', 'repo/bin/mcp-server.mjs'), '/repo/bin/mcp-server.mjs', 'Unix root must remain a root')
assert.equal(sandbox.join('C:\\repo folder\\', 'tool/bin/server.mjs'), 'C:\\repo folder\\tool\\bin\\server.mjs', 'Windows path must preserve separators and spaces')
assert.equal(sandbox.join('D:/tools/', 'tool/bin/server.mjs'), 'D:/tools/tool/bin/server.mjs')
assert.equal(sandbox.tomlStr('a\x7fb'), '"a\\u007fb"', 'TOML DEL must be escaped')
for (const value of ['C:\\tools\\folder with spaces', 'a"b', 'a\nb', '中文']) {
  assert.equal(JSON.parse(sandbox.tomlStr(value)), value, 'TOML basic-string escape should round-trip ordinary input')
}
assert.ok(Array.isArray(servers) && servers.length >= 12, `expected >=12 servers, got ${servers.length}`)
const ids = new Set()
for (const s of servers) {
  assert.ok(s.id && s.repo && s.ver && s.cmd && typeof s.args === 'function', `invalid server entry: ${s.id}`)
  assert.ok(!ids.has(s.id), `duplicate server id: ${s.id}`)
  ids.add(s.id)
  const args = s.args('/base', '/skills', '/tools.json')
  assert.ok(Array.isArray(args), `args() must return array for ${s.id}`)
}

// 3. Also validate README.md has no stale renamed repo links
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8')
for (const old of ['dsh-skill-index', 'dsh-repo-audit', 'dsh-miniapp-audit', 'dsh-zip-verify', 'dsh-aigc-label', 'dsh-font-subset', 'dsh-resolve', 'dsh-project-tools', 'dsh-tool-gate']) {
  assert.ok(!readme.includes(`Lee2277-t/${old}`), `README.md still links to old repo Lee2277-t/${old}`)
}

if (online) {
  for (const s of servers) {
    const resp = await fetch(`https://api.github.com/repos/Lee2277-t/${s.repo}/releases/latest`, {
      headers: { 'User-Agent': 'awesome-lee2277-check' },
    })
    if (!resp.ok) throw new Error(`GitHub API failed for ${s.repo}: ${resp.status}`)
    const data = await resp.json()
    if (data.tag_name !== s.ver) {
      throw new Error(`Version drift for ${s.repo}: mcp-config.html has ${s.ver}, GitHub latest is ${data.tag_name}`)
    }
    console.log(`ONLINE OK ${s.repo} ${s.ver}`)
  }
}

console.log(`site check OK: 2 pages verified, ${servers.length} MCP servers validated, 0 stale dsh-* links`)

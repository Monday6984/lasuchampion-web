// cPanel startup file ("Application startup file" in Setup Node.js App).
// Loads the site's settings from .env next to this file, then starts the Next.js server in ./build.
// The build lives in a subfolder because cPanel's Node manager reserves node_modules in the app's root folder.
'use strict'
const fs = require('fs')
const path = require('path')

const envFile = path.join(__dirname, '.env')
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    if (/^\s*(#|$)/.test(line)) continue
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/)
    if (!m) continue
    let value = m[2]
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1)
    // Settings made in cPanel's own environment-variable form win over the file.
    if (process.env[m[1]] === undefined) process.env[m[1]] = value
  }
}

process.env.NODE_ENV = 'production'
// cPanel sets HOSTNAME to the server's name; Next.js would try to listen on it. Passenger handles the real port.
process.env.HOSTNAME = process.env.LISTEN_HOST || '127.0.0.1'
process.env.PORT = process.env.PORT || '3000'

// The build's server.js is an ES module, so it is loaded with import().
import(require('url').pathToFileURL(path.join(__dirname, 'build', 'server.js')).href).catch((err) => {
  console.error(err)
  process.exit(1)
})

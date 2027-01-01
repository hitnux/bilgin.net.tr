import { copyFileSync } from 'node:fs'

copyFileSync(new URL('../CNAME', import.meta.url), new URL('../out/CNAME', import.meta.url))

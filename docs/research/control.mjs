import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../../', import.meta.url)))
const git = 'C:/Program Files/Git/cmd/git.exe'
const read = path => readFileSync(path, 'utf8')
console.log(new Date().toISOString(), process.cwd())
for (const args of ['rev-parse --short HEAD', 'status -sb -uall', 'diff --stat', 'diff --cached --stat', 'diff --check']) {
  console.log(execFileSync(existsSync(git) ? git : 'git', ['--no-optional-locks', ...args.split(' ')], { encoding: 'utf8' }).trim())
}
console.log(read('docs/project/TASKS.md').split('\n').filter(line => line.includes('| En curso |')))
const dir = 'docs/research/'
const refs = read(dir+'parcelas.csv').trim().split(/\r?\n/).slice(1).map(row => row.split(',')[1])
const first = ['2331204VK5723A','2331206VK5723A','2433404VK5723C','2433405VK5723C']
if (new Set(refs).size !== refs.length || !first.every(id => refs.includes(id))) throw Error('Revisar parcelas')
const jobs = [...first,...refs.filter(id => !first.includes(id))].map(id => 'buildings/'+id)
jobs.splice(4, 0, 'volta-audit/fachadas','volta-audit/vehiculos','visual-audit/esquinas')
jobs.push('developments/promociones','commerce/delibes','materials/paleta','geographic-sources/alturas','volta-audit/luz','volta-audit/vegetacion','volta-audit/lod','visual-audit/recorrido')
let done = 0
for (const job of jobs) {
  const path = dir+job+'.md'
  if (!existsSync(path)) console.log('PENDIENTE',path)
  else {
    const body = read(path)
    const missing = ['Evidencia','Confianza','Aplicación','Pendientes'].filter(h => !body.split(/\r?\n/).includes('## '+h))
    if (missing.length || !/^Estado: (Documentada|Parcial|Bloqueada)\r?$/m.test(body)) console.log('REVISAR',path,missing,'y estado')
    else done++
  }
}
console.log(done,'de',jobs.length,'fichas con estructura válida. Verificar evidencia manualmente.')
if (existsSync(dir+'STOP')) console.log('STOP solicitado. Cierra el turno.')

import { __unstable__loadDesignSystem as load } from 'tailwindcss'

const calls = []
const createDesign = () =>
  load('@plugin "demo";', {
    loadModule: async () => ({
      base: '.',
      module: ({ matchComponents }) => {
        matchComponents({
          glyph: (value) => {
            calls.push(value)
            return {}
          },
        })
      },
    }),
  })

const design = await createDesign()
design.canonicalizeCandidates(['flex', 'rounded-[10px]'], { collapse: true })
console.log('Unrelated classes:', calls.splice(0))

design.candidatesToCss(['glyph-[10px]'])
console.log('Explicit glyph, same instance:', calls.splice(0))

const fresh = await createDesign()
fresh.candidatesToCss(['glyph-[10px]'])
console.log('Explicit glyph, fresh instance:', calls.splice(0))

const single = await createDesign()
single.canonicalizeCandidates(['[writing-mode:vertical-rl]'], { collapse: false })
console.log('Single arbitrary property:', calls.splice(0))

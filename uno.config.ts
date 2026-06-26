import { defineConfig, presetUno, transformerDirectives, transformerVariantGroup } from 'unocss'

export default defineConfig({
  presets: [presetUno()],
  shortcuts: {
    'btn-reset': 'border-0 bg-transparent p-0 text-inherit cursor-pointer',
    'glass-dark': 'border border-[rgba(148,163,184,0.18)] bg-[rgba(15,23,42,0.58)] backdrop-blur-[18px] shadow-[0_24px_70px_rgba(15,23,42,0.35)]',
    'glass-light': 'border border-[rgba(148,163,184,0.22)] bg-[rgba(255,255,255,0.72)] backdrop-blur-[18px] shadow-[0_24px_70px_rgba(148,163,184,0.2)]',
    'truncate-line': 'min-w-0 overflow-hidden text-ellipsis whitespace-nowrap',
  },
  transformers: [transformerDirectives(), transformerVariantGroup()],
})

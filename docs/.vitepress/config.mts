import { defineConfig } from 'vitepress'
import en from './locales/en'
import zh from './locales/zh'

// 中英文之间添加空格的函数
function addSpaceBetweenChineseAndEnglish(text: string): string {
  if (!text) return text

  // 在中文后面加空格（后面是英文）
  return text
    .replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g, '$1 $2')
    .replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g, '$1 $2')
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // This repository is published below /magic/ on GitHub Pages.
  base: '/magic/',
  title: "Magic Docs",
  description: "The New Generation Enterprise-level AI Application Innovation Engine",
  locales: {
    root: en,
    zh: zh
  },
  ignoreDeadLinks: true,
  markdown: {
    config: (md) => {
      const originalRender = md.renderer.rules.text || ((tokens, idx, options, env, self) => {
        return self.renderToken(tokens, idx, options)
      })

      md.renderer.rules.text = (tokens, idx, options, env, self) => {
        const content = tokens[idx].content
        const processed = addSpaceBetweenChineseAndEnglish(content)
        tokens[idx].content = processed
        return originalRender(tokens, idx, options, env, self)
      }

      if (md.renderer.rules.inline) {
        const originalInlineRender = md.renderer.rules.inline

        md.renderer.rules.inline = (tokens, idx, options, env, self) => {
          const token = tokens[idx]

          if (token.children) {
            token.children.forEach((child) => {
              if (child.type === 'text') {
                child.content = addSpaceBetweenChineseAndEnglish(child.content)
              }
            })
          }

          return originalInlineRender(tokens, idx, options, env, self)
        }
      }
    }
  },
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/dtyq/magic' }
    ],
    search: {
      provider: 'local'
    },
    outline: {
      level: 'deep',
    }
  }
})

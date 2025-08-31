import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = process.env.GITHUB_REPOSITORY?.split('/')?.[1] ?? ''
const isProjectPage = repoName && !repoName.includes('.github.io')

export default defineConfig({
  plugins: [react()],
  base: isProjectPage ? `/${repoName}/` : '/'
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    // 添加 build 选项，修改输出路径为 docs
    build: {
        outDir: 'docs'
    }
})

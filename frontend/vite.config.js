import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// On Vercel/Netlify build to ./dist; locally build into the Spring Boot static folder.
const cloud = process.env.VERCEL || process.env.NETLIFY
export default defineConfig({ plugins:[react()], server:{ proxy:{ '/api':'http://localhost:8080' } }, build:{ outDir: cloud ? 'dist' : '../backend/src/main/resources/static', emptyOutDir:true } })

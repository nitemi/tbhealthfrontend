import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        outDir: path.resolve(__dirname, '../wwwroot'), // Output to ASP.NET Core wwwroot
        assetsDir: 'assets',                           // Put CSS/images in assets/
        emptyOutDir: true,                             // Clear wwwroot before build
    },
    base: '/',                                       // Ensure correct paths
})




// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

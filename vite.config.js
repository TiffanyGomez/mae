import { defineConfig } from "vite";

// base "./" : le dossier dist fonctionne même s'il n'est pas à la racine d'un serveur.
export default defineConfig({ base: "./" });

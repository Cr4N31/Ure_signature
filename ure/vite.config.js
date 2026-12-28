import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync } from "node:fs";
import { resolve, join, extname } from "node:path";

function shoeImages() {
  const moduleId = "virtual:shoe-images";
  const galleryId = "virtual:gallery-images";
  const resolvedId = "\0" + moduleId;
  let shoeRoot;
  let galleryRoot;
  return {
    name: "shoe-images",
    configResolved(config) {
      shoeRoot = resolve(config.publicDir, "shoes");
      galleryRoot = resolve(config.publicDir, "gallery");
    },
    resolveId(id) {
      if (id === moduleId) return resolvedId;
      if (id === galleryId) return "\0" + galleryId;
    },
    load(id) {
      if (id === "\0" + galleryId) {
        let files = [];
        try { files = readdirSync(galleryRoot, { withFileTypes: true }); }
        catch (error) { if (error.code !== "ENOENT") throw error; }
        const images = files.filter(file => file.isFile() && [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(extname(file.name).toLowerCase()))
          .map(file => file.name)
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
          .map(name => "/gallery/" + encodeURIComponent(name));
        return "export default " + JSON.stringify(images);
      }
      if (id !== resolvedId) return;
      const images = {};
      for (const group of ["neutral", "men", "women"]) {
        let files = [];
        try {
          files = readdirSync(join(shoeRoot, group), { withFileTypes: true });
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
        }
        images[group] = files
          .filter(file => file.isFile() && [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(extname(file.name).toLowerCase()))
          .map(file => file.name)
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
          .map(name => "/shoes/" + group + "/" + encodeURIComponent(name));
      }
      return "export default " + JSON.stringify(images);
    },
    configureServer(server) {
      server.watcher.add([shoeRoot, galleryRoot]);
      const refresh = (file) => {
        const normalized = resolve(file);
        const isShoe = normalized.startsWith(shoeRoot + "\\") || normalized.startsWith(shoeRoot + "/");
        const isGallery = normalized.startsWith(galleryRoot + "\\") || normalized.startsWith(galleryRoot + "/");
        if (!isShoe && !isGallery) return;
        const mod = server.moduleGraph.getModuleById(isShoe ? resolvedId : "\0" + galleryId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh).on("unlink", refresh);
    },
  };
}

export default defineConfig({
  plugins: [shoeImages(), react(), tailwindcss()],
});



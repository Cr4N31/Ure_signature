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
      const products = {};
      const extensions = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
      const isImage = file => file.isFile() && extensions.includes(extname(file.name).toLowerCase());
      const sortNames = (a, b) => a.localeCompare(b, undefined, { numeric: true });
      const read = (path) => {
        try { return readdirSync(path, { withFileTypes: true }); }
        catch (error) { if (error.code === "ENOENT") return []; throw error; }
      };
      const url = (parts) => "/shoes/" + parts.map(part => encodeURIComponent(part).replace(/%26/g, "&")).join("/");
      for (const group of ["neutral", "men", "women"]) {
        products[group] = read(join(shoeRoot, group))
          .filter(entry => entry.isDirectory())
          .sort((a, b) => sortNames(a.name, b.name))
          .map(folder => ({
            folder: folder.name,
            images: read(join(shoeRoot, group, folder.name)).filter(isImage)
              .map(file => file.name).sort(sortNames)
              .map(name => url([group, folder.name, name])),
          }))
          .filter(product => product.images.length > 0);
      }
      return "export default " + JSON.stringify(products);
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
      server.watcher.on("add", refresh).on("unlink", refresh).on("addDir", refresh).on("unlinkDir", refresh);
    },
  };
}

export default defineConfig({
  plugins: [shoeImages(), react(), tailwindcss()],
});




import { defineConfig } from "@vueform/vueform";
import tailwind from "@vueform/vueform/dist/tailwind";
import es from "@vueform/vueform/locales/es";
export default defineConfig({
    theme: tailwind,
    locales: { es },
    locale: "es",
});

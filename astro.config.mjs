// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import sentry from "@sentry/astro";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  output: "server",

  integrations: [
    starlight({
      title: "My Docs",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
      ],
      sidebar: [
        {
          label: "Guides",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Example Guide", slug: "guides/example" },
          ],
        },
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "reference" } }],
        },
      ],
    }),
    sentry({
      sourceMapsUploadOptions: {
        project: "your-project-slug",
        authToken: "your-project-auth-token",
      },
    }),
  ],

  adapter: node({
    mode: "standalone",
  }),
});

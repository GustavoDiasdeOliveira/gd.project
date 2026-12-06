import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Projetos",
      schema: z.object({
        title: z.string().min(1),
        type: z.string().min(1),
        category: z.enum(["n8n-ai", "web-design", "market-intelligence"]),
        secondaryCategory: z.enum(["n8n-ai", "web-design", "market-intelligence"]).optional(),
        description: fields.textarea(),
        tags: fields.tags(),
        liveUrl: fields.url().optional(),
        githubUrl: fields.url().optional(),
        gradient: z.enum(["primary", "secondary", "brand"]).default("primary"),
        stage: z.enum(["Em desenvolvimento", "Em produção", "Em breve"]).optional(),
        image: fields.image().optional(),
        featured: z.boolean().default(false),
        sortOrder: z.number().int().min(0).default(100),
        status: z.enum(["draft", "published"]).default("published"),
      }),
    }),
  },
})

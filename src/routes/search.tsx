import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SearchPage } from "@/pages/search-page";

const searchSchema = z.object({
  query: z.string().catch("").default(""),
  page: z.coerce.number().int().positive().catch(1).default(1),
  target: z.enum(["title", "person", "publisher"]).catch("title").default("title"),
});

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  component: SearchPage,
});

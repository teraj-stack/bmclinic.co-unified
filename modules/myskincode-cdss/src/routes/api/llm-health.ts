import { createFileRoute } from "@tanstack/react-router";
import { handleLlmHealthRequest } from "@/lib/llm/llmHealth";

export const Route = createFileRoute("/api/llm-health")({
  server: {
    handlers: {
      GET: async ({ request }) => handleLlmHealthRequest(request),
    },
  },
});

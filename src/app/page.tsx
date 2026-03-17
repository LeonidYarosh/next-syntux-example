import { GeneratedUI } from "@/lib/getsyntux/GeneratedUI";
import { createAnthropic } from "@ai-sdk/anthropic";

export const dynamic = "force-dynamic";


/* this example uses Claude, but all models are supported! */
const anthropic = createAnthropic({ apiKey: process.env.CLAUDE_API_KEY })

const user = {
  name: "Alice Johnson",
  email: "alice@example.com",
  role: "Software Engineer",
  joined: "2022-03-15",
  stats: {
    commits: 342,
    pullRequests: 87,
    reviews: 210,
  },
};

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col gap-8 py-16 px-8 bg-white dark:bg-black">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          syntux — GeneratedUI Example
        </h1>

        <GeneratedUI
          model={anthropic("claude-haiku-4-5-20251001")}
          value={user}
          hint="Display as a user profile card with stats"
        />
      </main>
    </div>
  );
}

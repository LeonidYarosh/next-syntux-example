import { GeneratedUI } from "@/lib/getsyntux/GeneratedUI";
import { createOpenAI } from "@ai-sdk/openai";

export const dynamic = "force-dynamic";

const openai = createOpenAI({
  apiKey: process.env.GPTUNNEL_API_KEY,
  baseURL: "https://gptunnel.ru",
});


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
          model={openai("claude-3-5-sonnet")}
          value={user}
          hint="Display as a user profile card with stats"
        />
      </main>
    </div>
  );
}

import { useState } from "react";
import "./App.css";
import { ArrowUp } from "lucide-react";
import { SkeletonCard } from "./components/SkeletonCard";
import { CommitCard } from "./components/CommitCard";
import { Background } from "./components/Background";

function App() {
  const [diff, setDiff] = useState("");
  const [commits, setCommits] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!diff.trim()) return;

    try {
      setIsLoading(true);
      setError("");

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/generate-commit`,
        {
          method: "POST",
          body: JSON.stringify({ diff }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const { commits } = await res.json();
      setCommits(commits);
      setDiff("");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to generate commits";
      setError(errorMessage);
      console.error("Failed to generate commits:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col items-center box-border p-4">
      <Background />
      <div className="mb-4">
        <h1 className="font-semibold m-0 mb-4">🚀 Commit genius</h1>
        <p className="m-0 mb-4">Generate smart commits messages</p>
      </div>

      <div
        className={`flex w-full gap-3 mb-4 transition-all duration-500 ${
          commits.length || isLoading
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {isLoading
          ? Array(3)
              .fill(0)
              .map((_, index) => <SkeletonCard key={index} />)
          : commits.map(({ title, description }, index) => (
              <CommitCard
                key={index}
                index={index}
                title={title}
                description={description}
              />
            ))}
      </div>

      {error && (
        <div className="w-full max-w-2xl mb-4 p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-sm text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={`relative w-full max-w-2xl min-h-40 ${
          commits.length && "grow"
        }`}
      >
        <div
          className={`dark:bg-surface-dark/20 bg-surface/20 border dark:border-border-dark border-border h-full max-h-40 rounded-sm transition-all duration-500 ease-out ${
            commits.length && "sticky top-full"
          }`}
        >
          <textarea
            placeholder="Paste your git diff here..."
            className="w-full h-full resize-none px-4 py-2 bg-inherit font-mono placeholder:font-sans no-scrollbar border-none outline-none "
            name="diffInput"
            id="diffInput"
            value={diff}
            onChange={(e) => setDiff(e.target.value)}
          />

          <button
            type="submit"
            className="p-2 disabled:bg-muted-dark disabled:hover:bg-muted/80 dark:bg-secondary-dark bg-secondary rounded-full absolute right-2 bottom-2 hover:cursor-pointer dark:hover:bg-secondary-dark/70 hover:bg-secondary/70  transition-colors"
            disabled={isLoading || !diff.trim()}
          >
            <ArrowUp className="text-surface dark:text-surface-dark" size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;

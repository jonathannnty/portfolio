import SpotifyWidget from "./spotify-widget";
import GitHubHeatmap from "./github-heatmap";
import type { GitHubData } from "@/lib/activity/github";

/**
 * GitHub's numbers change slowly, so they are part of the page. What's playing on
 * Spotify is asked for by the visitor's browser and unfolds when there is a song.
 */
export default function ActivityStrip({ github }: { github: GitHubData }) {
  return (
    <div className="mb-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {github && <GitHubHeatmap data={github} />}
      <SpotifyWidget />
    </div>
  );
}

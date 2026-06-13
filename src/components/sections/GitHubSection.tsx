import { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { siteConfig } from "../../config/site";

interface GitHubData {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface RepoData {
  name: string;
  stargazers_count: number;
  language: string | null;
  html_url: string;
}

interface GitHubSectionProps {
  compact?: boolean;
}

export default function GitHubSection({ compact: _compact }: GitHubSectionProps) {
  const [profile, setProfile] = useState<GitHubData | null>(null);
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${siteConfig.githubUsername}`),
          fetch(`https://api.github.com/users/${siteConfig.githubUsername}/repos?sort=updated&per_page=6`),
        ]);
        if (profileRes.ok) setProfile(await profileRes.json());
        if (reposRes.ok) setRepos(await reposRes.json());
      } catch {
        /* fallback */
      } finally {
        setLoading(false);
      }
    };
    fetchGitHub();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="card text-center py-8 text-sm text-slate-500">
        GitHub data unavailable. Update username in config.
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="card lg:col-span-1">
        <img
          src={profile.avatar_url}
          alt={profile.name || profile.login}
          className="h-16 w-16 rounded-full border border-slate-200 dark:border-slate-700"
        />
        <h3 className="mt-3 font-semibold">{profile.name || profile.login}</h3>
        <p className="text-sm text-slate-500">@{profile.login}</p>
        {profile.bio && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{profile.bio}</p>
        )}
        <div className="mt-4 flex gap-4 text-sm">
          <span><strong>{profile.public_repos}</strong> repos</span>
          <span><strong>{profile.followers}</strong> followers</span>
        </div>
        <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
          <FaGithub className="h-4 w-4" /> View Profile
        </a>
      </div>

      <div className="card lg:col-span-2">
        <h4 className="mb-4 text-sm font-semibold">Recent Repositories</h4>
        <div className="grid gap-2 sm:grid-cols-2">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200 p-3 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600 transition-colors"
            >
              <div className="flex items-center gap-2">
                <FaCodeBranch className="h-3.5 w-3.5 text-slate-400" />
                <span className="truncate text-sm font-medium">{repo.name}</span>
              </div>
              <div className="mt-1 flex gap-3 text-xs text-slate-500">
                {repo.language && <span>{repo.language}</span>}
                <span className="flex items-center gap-1">
                  <FaStar className="h-3 w-3" /> {repo.stargazers_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const { useState } = React;

const page = {
  key: "git",
  title: "Git ",
  titleAccent: "& GitHub",
  eyebrow: "// field guide",
  brandPill: "version control",
  accent: "#f97316",
  glowA: "rgba(249, 115, 22, 0.15)",
  glowB: "rgba(59, 130, 246, 0.12)",
  description:
    "The commands you reach for when you need to sync safely, branch without fear, inspect history, and recover from the most common mistakes.",
  metaLabel: "Best For",
  metaValue: "Daily repo flow and team-safe Git habits.",
  metaNote: "Fetch first. Read the diff before pulling. Branch before you break things.",
  footerLeft: "git fetch before git pull",
  footerRight: "branch small · commit clearly · push intentionally",
  cards: [
    {
      num: "01",
      color: "orange",
      tag: "daily routine",
      title: "Start the day without surprises",
      desc: "Refresh your local view of the remote before changing anything.",
      code: `git fetch origin\ngit status\ngit log HEAD..origin/main --oneline`,
    },
    {
      num: "02",
      color: "green",
      tag: "save work",
      title: "Stage, commit, and push your changes",
      desc: "The classic path when your work is ready to leave your machine.",
      code: `git add .\ngit commit -m "message"\ngit push`,
    },
    {
      num: "03",
      color: "blue",
      tag: "sync check",
      title: "See whether you need to pull or push",
      desc: "Compare local and remote after a fetch, without mutating the branch.",
      code: `git fetch origin\n\n# commits you need to pull\ngit log HEAD..origin/main --oneline\n\n# commits you still need to push\ngit log origin/main..HEAD --oneline`,
    },
    {
      num: "04",
      color: "yellow",
      tag: "branching",
      title: "Start a new feature branch",
      desc: "Keep main stable and isolate the new work from the start.",
      code: `git checkout main\ngit pull\ngit checkout -b feature/name\ngit push -u origin feature/name`,
    },
    {
      num: "05",
      color: "red",
      tag: "rollback",
      title: "Undo the latest commit locally",
      desc: "Use the soft reset when you want the changes back in your working tree.",
      code: `# undo commit, keep the changes\ngit reset --soft HEAD~1\n\n# undo commit and discard changes\ngit reset --hard HEAD~1`,
    },
    {
      num: "06",
      color: "teal",
      tag: "stash",
      title: "Pause work and switch context quickly",
      desc: "Useful when you need to jump to another branch before this task is clean.",
      code: `git stash\ngit checkout other-branch\n# do the quick fix\ngit checkout -\ngit stash pop`,
    },
    {
      num: "07",
      color: "blue",
      tag: "conflicts",
      title: "Resolve a merge conflict step by step",
      desc: "Fix the marked sections, then stage and commit the resolved files.",
      code: `git status\n\n# edit files and remove conflict markers\n<<<<<<< HEAD\nyour change\n=======\ntheir change\n>>>>>>> origin/main\n\ngit add .\ngit commit -m "resolve merge conflict"`,
      wide: true,
    },
    {
      num: "08",
      color: "orange",
      tag: "discard",
      title: "Throw away changes in a file",
      desc: "Restore the file from the current commit, or unstage it if needed.",
      code: `git restore path/to/file\n\ngit restore --staged path/to/file`,
    },
    {
      num: "09",
      color: "green",
      tag: "history",
      title: "Inspect what changed and who changed it",
      desc: "These are the fastest history checks when you are debugging or reviewing.",
      code: `git log --oneline -10\ngit diff\ngit blame path/to/file`,
    },
    {
      num: "10",
      color: "yellow",
      tag: "branches",
      title: "List branches, switch, and clean up",
      desc: "Useful after a feature lands and you want to prune local leftovers.",
      code: `git branch -a\ngit checkout main\ngit branch -d feature/name`,
    },
    {
      num: "11",
      color: "red",
      tag: "force push",
      title: "Force-push with the safer option",
      desc: "Only use this on your own branch when rewriting history is intentional.",
      code: `git push --force-with-lease\n\n# safer than --force\n# it stops if someone else updated remote`,
    },
    {
      num: "12",
      color: "teal",
      tag: "release",
      title: "Create and push a version tag",
      desc: "Mark a release point so the team can reference it later.",
      code: `git tag v1.0.0\ngit push origin v1.0.0\ngit tag --list`,
    },
  ],
};

const colors = {
  orange: ["#f97316", "rgba(249, 115, 22, 0.14)", "rgba(249, 115, 22, 0.28)"],
  green: ["#4ade80", "rgba(74, 222, 128, 0.14)", "rgba(74, 222, 128, 0.28)"],
  blue: ["#60a5fa", "rgba(96, 165, 250, 0.14)", "rgba(96, 165, 250, 0.28)"],
  red: ["#f87171", "rgba(248, 113, 113, 0.14)", "rgba(248, 113, 113, 0.28)"],
  yellow: ["#fbbf24", "rgba(251, 191, 36, 0.14)", "rgba(251, 191, 36, 0.28)"],
  teal: ["#2dd4bf", "rgba(45, 212, 191, 0.14)", "rgba(45, 212, 191, 0.28)"],
};

const PRODUCTION_CHEATSHEET_LINKS = {
  git: "https://git.cobanov.dev/",
  vim: "https://vim.cobanov.dev/",
  tmux: "https://tmux.cobanov.dev/",
};

const LANDING_HREF = "https://cobanov.dev/";

function isLocalhost() {
  const h = window.location.hostname;
  return h === "localhost" || h === "127.0.0.1" || h === "[::1]";
}

function getNavHref(key) {
  if (isLocalhost()) {
    return `../${key}/`;
  }
  return PRODUCTION_CHEATSHEET_LINKS[key];
}

function getBrandHref() {
  if (isLocalhost()) {
    return "../";
  }
  return LANDING_HREF;
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.select();

  const copied = document.execCommand("copy");
  document.body.removeChild(textArea);
  return copied;
}

function CodeLine({ line, accent }) {
  const trimmed = line.trim();
  const isComment = trimmed.startsWith("#") || trimmed.startsWith('"');

  if (isComment) {
    return <span className="code-line comment">{line || " "}</span>;
  }

  if (!trimmed) {
    return <span className="code-line">&nbsp;</span>;
  }

  const match = line.match(
    /^(\s*)([:/][^\s]+|tmux(?:\s+[^\s]+)?|git(?:\s+[^\s]+)?|Ctrl-b|Prefix)(.*)$/
  );

  if (!match) {
    return <span className="code-line">{line}</span>;
  }

  return (
    <span className="code-line">
      {match[1]}
      <span className="code-token command" style={{ color: accent }}>
        {match[2]}
      </span>
      {match[3]}
    </span>
  );
}

function Card({ card }) {
  const [copyStatus, setCopyStatus] = useState("idle");
  const [accent, tagBg, tagBorder] = colors[card.color];

  const handleCopy = async () => {
    try {
      const copied = await copyToClipboard(card.code);
      setCopyStatus(copied ? "success" : "error");
    } catch {
      setCopyStatus("error");
    }

    window.setTimeout(() => setCopyStatus("idle"), 1500);
  };

  return (
    <article
      className={`card ${card.wide ? "card-wide" : ""}`}
      style={{
        "--card-accent": accent,
        "--card-tag-bg": tagBg,
        "--card-tag-border": tagBorder,
      }}
    >
      <div className="card-number mono">{card.num}</div>
      <div className="card-tag mono">{card.tag}</div>
      <h2 className="card-title">{card.title}</h2>
      <p className="card-description">{card.desc}</p>
      <div className="code-wrap">
        <pre className="code-block">
          <code>
            {card.code.split("\n").map((line, index) => (
              <CodeLine key={`${card.num}-${index}`} line={line} accent={accent} />
            ))}
          </code>
        </pre>
        <button
          type="button"
          className={`copy-button mono ${copyStatus !== "idle" ? copyStatus : ""}`}
          aria-label={`Copy commands for ${card.title}`}
          onClick={handleCopy}
        >
          {copyStatus === "success" ? "copied" : copyStatus === "error" ? "failed" : "copy"}
        </button>
      </div>
    </article>
  );
}

function App() {
  return (
    <main
      className="page-shell"
      style={{
        "--page-accent": page.accent,
        "--page-glow-a": page.glowA,
        "--page-glow-b": page.glowB,
      }}
    >
      <div className="page-frame">
        <nav className="top-nav" aria-label="Cheat sheet navigation">
          <div className="top-nav-brand">
            <a className="brand-label mono" href={getBrandHref()}>
              cobanov.dev / cheatsheets
            </a>
            <span className="brand-pill mono">{page.brandPill}</span>
          </div>
          <div className="top-nav-links">
            {[
              { key: "git", label: "Git" },
              { key: "vim", label: "Vim" },
              { key: "tmux", label: "tmux" },
            ].map(({ key, label }) => (
              <a
                key={key}
                className={`top-link ${page.key === key ? "active" : ""}`}
                href={getNavHref(key)}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        <header className="hero">
          <div>
            <p className="eyebrow mono">{page.eyebrow}</p>
            <h1 className="hero-title">
              {page.title}
              <span className="hero-accent">{page.titleAccent}</span>
            </h1>
            <p className="hero-description">{page.description}</p>
          </div>

          <aside className="hero-meta">
            <div>
              <div className="hero-meta-label mono">{page.metaLabel}</div>
              <div className="hero-meta-value">{page.metaValue}</div>
            </div>
            <div className="hero-meta-small">{page.metaNote}</div>
          </aside>
        </header>

        <section className="cards-grid" aria-label="Git cheat sheet">
          {page.cards.map((card) => (
            <Card key={card.num} card={card} />
          ))}
        </section>

        <footer className="page-footer mono">
          <span>{page.footerLeft}</span>
          <span>{page.footerRight}</span>
        </footer>
      </div>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

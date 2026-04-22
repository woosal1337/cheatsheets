const { useState } = React;

const page = {
  key: "tmux",
  title: "tmux",
  titleAccent: " Workflow",
  eyebrow: "// terminal control",
  brandPill: "multiplexer",
  accent: "#60a5fa",
  glowA: "rgba(59, 130, 246, 0.16)",
  glowB: "rgba(14, 165, 233, 0.1)",
  description:
    "A practical guide for starting sessions, splitting panes, navigating windows, and keeping long-running terminal work organized instead of chaotic.",
  metaLabel: "Prefix",
  metaValue: "Most shortcuts start with Ctrl-b.",
  metaNote: "Press the prefix first, then the next key. Commands below assume the default tmux prefix.",
  footerLeft: "prefix first, then the command",
  footerRight: "sessions hold projects · windows group tasks · panes split focus",
  cards: [
    {
      num: "01",
      color: "blue",
      tag: "sessions",
      title: "Create, list, attach, and kill sessions",
      desc: "This is the tmux backbone when you want work to survive terminal restarts.",
      code: `tmux new -s work\ntmux ls\ntmux attach -t work\ntmux kill-session -t work`,
    },
    {
      num: "02",
      color: "teal",
      tag: "detach",
      title: "Leave a session running and come back later",
      desc: "Detach now, then reattach from another terminal or after a reboot.",
      code: `Ctrl-b d\ntmux attach -t work`,
    },
    {
      num: "03",
      color: "green",
      tag: "windows",
      title: "Open and navigate windows",
      desc: "Think of windows as task groups inside the same session.",
      code: `Ctrl-b c\nCtrl-b n\nCtrl-b p\nCtrl-b ,\nCtrl-b 0..9`,
    },
    {
      num: "04",
      color: "orange",
      tag: "panes",
      title: "Split the terminal into panes",
      desc: "Use panes when you want logs, editor, and shell visible at the same time.",
      code: `Ctrl-b %\nCtrl-b "\nCtrl-b arrow-key\nCtrl-b x`,
    },
    {
      num: "05",
      color: "yellow",
      tag: "layout",
      title: "Resize panes and zoom the one you care about",
      desc: "Good for temporarily promoting one pane without losing the grid.",
      code: `Ctrl-b Alt-Left\nCtrl-b Alt-Right\nCtrl-b Alt-Up\nCtrl-b Alt-Down\nCtrl-b z`,
    },
    {
      num: "06",
      color: "red",
      tag: "copy mode",
      title: "Scroll, search, and copy from history",
      desc: "Enter copy mode when the output is already off-screen.",
      code: `Ctrl-b [\n/text\nn\nSpace\nEnter`,
      wide: true,
    },
    {
      num: "07",
      color: "blue",
      tag: "lists",
      title: "Jump around windows and sessions visually",
      desc: "These pickers help when you have several things running at once.",
      code: `Ctrl-b w\nCtrl-b s\nCtrl-b $`,
    },
    {
      num: "08",
      color: "teal",
      tag: "sync panes",
      title: "Send the same command to every pane",
      desc: "Very handy when you intentionally need mirrored commands in multiple panes.",
      code: `Ctrl-b :setw synchronize-panes on\n# type once, every pane receives it\nCtrl-b :setw synchronize-panes off`,
    },
    {
      num: "09",
      color: "green",
      tag: "move panes",
      title: "Swap panes or reorganize the current layout",
      desc: "Useful after a split order that felt right at first but no longer does.",
      code: `Ctrl-b o\nCtrl-b Space\nCtrl-b { \nCtrl-b }`,
    },
    {
      num: "10",
      color: "orange",
      tag: "rename",
      title: "Rename sessions and windows so they stay readable",
      desc: "A named tmux setup is much easier to return to later.",
      code: `Ctrl-b ,\nCtrl-b $\ntmux rename-session -t work api`,
    },
    {
      num: "11",
      color: "yellow",
      tag: "config",
      title: "Reload tmux config after editing it",
      desc: "No need to restart tmux just to test a mapping or setting change.",
      code: `tmux source-file ~/.tmux.conf`,
    },
    {
      num: "12",
      color: "red",
      tag: "clean exit",
      title: "Close the current pane, window, or whole session",
      desc: "Choose the smallest thing to close so you do not accidentally kill unrelated work.",
      code: `exit\nCtrl-b &\ntmux kill-session -t work`,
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

        <section className="cards-grid" aria-label="tmux cheat sheet">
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

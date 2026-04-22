const { useState } = React;

const page = {
  key: "vim",
  title: "Vim",
  titleAccent: " Basics",
  eyebrow: "// editor rhythm",
  brandPill: "text editor",
  accent: "#4ade80",
  glowA: "rgba(34, 197, 94, 0.15)",
  glowB: "rgba(45, 212, 191, 0.1)",
  description:
    "A fast reference for the motions, edits, searches, and window commands that make Vim feel less mysterious and a lot more useful.",
  metaLabel: "Best For",
  metaValue: "Mode switching, movement, edits, and staying oriented.",
  metaNote: "Normal mode is home base. If something feels weird, hit Esc first.",
  footerLeft: "esc is a reset button",
  footerRight: "move with intent · edit in chunks · search precisely",
  cards: [
    {
      num: "01",
      color: "green",
      tag: "open / save",
      title: "Save, quit, or leave without saving",
      desc: "The first commands most people want memorized immediately.",
      code: `:w\n:q\n:wq\n:q!`,
    },
    {
      num: "02",
      color: "teal",
      tag: "modes",
      title: "Enter insert mode from normal mode",
      desc: "Choose where the cursor should land before you start typing.",
      code: `i      # insert before cursor\na      # append after cursor\no      # open line below\nEsc    # back to normal mode`,
    },
    {
      num: "03",
      color: "blue",
      tag: "movement",
      title: "Jump faster than arrow keys ever will",
      desc: "These motions cover word jumps, line boundaries, and file navigation.",
      code: `w\nb\n0\n$\ngg\nG\n:42`,
    },
    {
      num: "04",
      color: "orange",
      tag: "copy / paste",
      title: "Yank, delete, and paste text",
      desc: "Think of Vim edits as operations you can repeat and scale.",
      code: `yy     # copy line\ndd     # cut line\np      # paste after\nP      # paste before\n3yy    # copy 3 lines`,
    },
    {
      num: "05",
      color: "yellow",
      tag: "undo",
      title: "Undo, redo, and repeat the last change",
      desc: "A tiny trio that pays for itself every single day.",
      code: `u\nCtrl-r\n.`,
    },
    {
      num: "06",
      color: "red",
      tag: "search",
      title: "Find text and replace it safely",
      desc: "Search first, then use a confirm flag when replacing across the file.",
      code: `/text\nn\nN\n:%s/old/new/g\n:%s/old/new/gc`,
    },
    {
      num: "07",
      color: "green",
      tag: "visual mode",
      title: "Select text by character, line, or block",
      desc: "Helpful when you need to inspect or edit a structured chunk quickly.",
      code: `v      # characterwise\nV      # linewise\nCtrl-v # blockwise\n>      # indent selection\n<      # outdent selection`,
      wide: true,
    },
    {
      num: "08",
      color: "teal",
      tag: "editing",
      title: "Change and delete around text objects",
      desc: "These are the commands that start making Vim feel magical.",
      code: `ciw    # change inner word\ndiw    # delete inner word\nci"    # change inside quotes\nda(    # delete around parentheses`,
    },
    {
      num: "09",
      color: "blue",
      tag: "splits",
      title: "Work with horizontal and vertical splits",
      desc: "Open another view, move between them, then close what you do not need.",
      code: `:split\n:vsplit\nCtrl-w h\nCtrl-w l\nCtrl-w q`,
    },
    {
      num: "10",
      color: "orange",
      tag: "buffers",
      title: "Open files and move through buffers",
      desc: "Useful when you are editing several files without leaving the session.",
      code: `:e path/to/file\n:ls\n:bn\n:bp\n:bd`,
    },
    {
      num: "11",
      color: "yellow",
      tag: "format",
      title: "Indent and reformat code blocks",
      desc: "Let Vim fix the shape of the text after you finish the content changes.",
      code: `>>\n<<\n=ap\ngg=G`,
    },
    {
      num: "12",
      color: "red",
      tag: "escape hatch",
      title: "Recover when the screen feels wrong",
      desc: "A few commands for those moments where you lose track of mode or search state.",
      code: `Esc\n:noh\n:set number\n:set relativenumber`,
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

        <section className="cards-grid" aria-label="Vim cheat sheet">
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

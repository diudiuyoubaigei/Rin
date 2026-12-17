import { SPONSOR } from "../sponsor";

/**
 * 页面最上方的赞助位。内容全部来自 src/sponsor.ts。
 */
export function SponsorBanner() {
  if (!SPONSOR.enabled || !SPONSOR.url) {
    return null;
  }

  const initials = SPONSOR.name.replace(/[^0-9a-zA-Z]/g, "").slice(0, 2) || SPONSOR.name.slice(0, 1);

  return (
    <aside className="cz-sponsor" aria-label={`${SPONSOR.label} ${SPONSOR.name}`}>
      <a className="cz-win cz-sponsor-win" href={SPONSOR.url} target="_blank" rel="noopener sponsored">
        <span className="cz-bar" style={{ ["--c" as string]: "var(--cz-yellow)" }}>
          <span className="cz-bar-t">
            {SPONSOR.label} <small>赞助位</small>
          </span>
          <span className="cz-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </span>
        <span className="cz-sponsor-in">
          <span className="cz-sponsor-logo" aria-hidden="true">
            {initials}
          </span>
          <span className="cz-sponsor-text">
            <span className="cz-sponsor-name">
              {SPONSOR.name}
              {SPONSOR.badges.map((badge) => (
                <span key={badge} className="cz-tag">
                  {badge}
                </span>
              ))}
            </span>
            <span className="cz-sponsor-tagline">{SPONSOR.tagline}</span>
          </span>
          <span className="cz-sponsor-cta">
            {SPONSOR.cta}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
        </span>
      </a>
    </aside>
  );
}

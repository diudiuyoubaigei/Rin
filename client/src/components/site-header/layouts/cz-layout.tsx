import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "wouter";
import { CZ_SITE } from "../../../cz-site";
import { LanguageSwitch, UserAvatar } from "../primitives/action-buttons";
import type { HeaderLayoutDefinition, HeaderLayoutRenderProps } from "../layout-types";
import type { SiteHeaderConfig } from "../shared";

/**
 * cz 风格：和 cz.ax 主页一样的“文件夹标签”顶栏。
 * 桌面和手机共用一套，手机上标签可以横向滑动。
 */

type CzTab = {
  href: string;
  cn: string;
  en: string;
  match: (location: string) => boolean;
};

function useCzTabs(): CzTab[] {
  const { t } = useTranslation();
  return [
    { href: "/", cn: t("article.title"), en: "POSTS", match: (l) => l === "/" || l.startsWith("/feed") },
    { href: "/timeline", cn: t("timeline"), en: "TIME", match: (l) => l === "/timeline" },
    { href: "/moments", cn: t("moments.title"), en: "MOMENTS", match: (l) => l === "/moments" },
    { href: "/hashtags", cn: t("hashtags"), en: "TAGS", match: (l) => l === "/hashtags" || l.startsWith("/hashtag/") },
    { href: "/friends", cn: t("friends.title"), en: "FRIENDS", match: (l) => l === "/friends" },
    { href: "/about", cn: t("about.title"), en: "ABOUT", match: (l) => l === "/about" },
  ];
}

export function CzLogo({ small = false }: { small?: boolean }) {
  return (
    <span className={`cz-logo${small ? " cz-logo-sm" : ""}`} aria-hidden="true">
      cz
    </span>
  );
}

function CzBrand({ siteConfig }: { siteConfig: SiteHeaderConfig }) {
  return (
    <Link href="/" aria-label="home" className="cz-brand">
      <CzLogo />
      <span className="cz-brand-text">
        <span className="cz-brand-name">{siteConfig.name}</span>
        {siteConfig.description ? <span className="cz-brand-desc">{siteConfig.description}</span> : null}
      </span>
    </Link>
  );
}

function CzSearch() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const [value, setValue] = useState("");
  const label = t("article.search.title");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const keyword = value.trim();
    if (keyword) {
      setLocation(`/search/${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <form className="cz-find" role="search" onSubmit={onSubmit}>
      <label className="cz-find-in">
        <span className="cz-sr">{label}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <input
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t("article.search.placeholder")}
          autoComplete="off"
        />
      </label>
    </form>
  );
}

function CzHeader({ children, profile, siteConfig }: HeaderLayoutRenderProps) {
  const [location] = useLocation();
  const tabs = useCzTabs();

  return (
    <nav className="cz-tabs" aria-label="页面导航">
      <div className="cz-tabs-in">
        <CzBrand siteConfig={siteConfig} />
        <div className="cz-tab-list">
          {tabs.map((tab) => {
            const selected = tab.match(location);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="cz-tab"
                aria-current={selected ? "page" : undefined}
                state={{ animate: true }}
              >
                <span className="cz-tab-cn">{tab.cn}</span>
                <span className="cz-tab-en" aria-hidden="true">
                  {tab.en}
                </span>
              </Link>
            );
          })}
        </div>
        <div className="cz-tools">
          <CzSearch />
          {children ? <div className="cz-tool-slot">{children}</div> : null}
          <a className="cz-home" href={CZ_SITE.homepage} title="回到主页">
            <span className="cz-home-t">{CZ_SITE.homepageLabel}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          <LanguageSwitch plain className="cz-tool-btn" />
          <UserAvatar profile={profile} plain className="cz-tool-btn" />
        </div>
      </div>
    </nav>
  );
}

export const czLayoutDefinition: HeaderLayoutDefinition = {
  kind: "top",
  renderDesktop(props) {
    return <CzHeader {...props} />;
  },
  renderMobile() {
    return null;
  },
  renderPreview(data) {
    return (
      <div className="cz-preview">
        <div className="cz-preview-top">
          <span className="cz-logo cz-logo-sm" aria-hidden="true">
            cz
          </span>
          <span className="cz-preview-name">{data.name}</span>
          <span className="cz-preview-pill" />
        </div>
        <div className="cz-preview-tabs">
          <span className="on">POSTS</span>
          <span>TIME</span>
          <span>TAGS</span>
        </div>
        <div className="cz-preview-body">
          <div className="cz-preview-win">
            <i style={{ background: "var(--cz-blue)" }} />
          </div>
          <div className="cz-preview-win">
            <i style={{ background: "var(--cz-mint)" }} />
          </div>
        </div>
      </div>
    );
  },
  renderRouteShell({ header, content, footer }) {
    return (
      <div className="cz-shell">
        {header}
        {content}
        {footer}
      </div>
    );
  },
};

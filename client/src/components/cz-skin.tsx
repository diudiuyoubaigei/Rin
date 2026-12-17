import { useEffect } from "react";
import { useSiteConfig } from "../hooks/useSiteConfig";
import { normalizeHeaderLayout } from "./site-header/layout-options";

/**
 * 选中 cz 布局时，给 <html> 加上 cz-skin，让 cz-theme.css 生效（包括后台、弹窗）。
 */
export function CzSkin() {
  const siteConfig = useSiteConfig();
  const enabled = normalizeHeaderLayout(siteConfig.headerLayout) === "cz";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("cz-skin", enabled);
    if (enabled && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("cz-motion");
    } else {
      root.classList.remove("cz-motion");
    }
  }, [enabled]);

  return null;
}

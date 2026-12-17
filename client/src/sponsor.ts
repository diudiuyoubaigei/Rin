/**
 * 顶部赞助位（广告位）的内容。
 * 想换广告、改文字或先关掉，只改这一个文件就行，改完重新部署。
 *
 * enabled  false 时整条广告不显示
 * label    标题栏左边的小字（像素字体）
 * name     赞助方名字，最醒目的一行
 * tagline  一句介绍
 * badges   名字旁边的小标签，可以留空数组
 * cta      按钮上的字
 * url      点击后打开的地址（新标签页打开）
 */
export type SponsorConfig = {
  enabled: boolean;
  label: string;
  name: string;
  tagline: string;
  badges: string[];
  cta: string;
  url: string;
};

export const SPONSOR: SponsorConfig = {
  enabled: true,
  label: "SPONSOR",
  name: "8v小屋",
  tagline: "8v 家的机场 · 高速稳定，AI 和流媒体都能解锁",
  badges: ["高速", "AI 解锁", "流媒体解锁"],
  cta: "去看看",
  url: "https://8v.nz",
};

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
  tagline: "本站赞助 · cz 自家的机场，需要的话来看看",
  badges: ["赞助"],
  cta: "去看看",
  url: "https://8v.nz",
};

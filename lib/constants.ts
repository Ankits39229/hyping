export const SERVER_IP = "play.hyping.net";

export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Shop", href: "#shop" },
  { label: "Vote", href: "#vote" },
  { label: "Wiki", href: "#wiki" },
  { label: "Rankings", href: "#rankings" },
] as const;

export const PLAY_MODES = [
  {
    title: "Survival",
    description: "Classic progression with economy",
    href: "#survival",
  },
  {
    title: "Skyblock",
    description: "Island challenges and upgrades",
    href: "#skyblock",
  },
  {
    title: "PvP Arena",
    description: "Fast combat and rankings",
    href: "#pvp",
  },
  {
    title: "Minigames",
    description: "Rotating arcade experiences",
    href: "#minigames",
  },
] as const;

export const CONNECT_PLATFORMS = [
  { title: "Java PC", href: "#java" },
  { title: "Bedrock", href: "#bedrock" },
  { title: "Mobile", href: "#mobile" },
  { title: "Switch", href: "#switch" },
  { title: "PlayStation", href: "#playstation" },
  { title: "Xbox", href: "#xbox" },
] as const;

export const TOOLKIT_ITEMS = [
  {
    id: "shop",
    title: "Shop",
    meta: "Ranks & cosmetics",
    href: "#shop",
    icon: "shopping-bag" as const,
    emphasized: false,
  },
  {
    id: "play",
    title: "Play",
    meta: "Join the server",
    href: "#play",
    icon: "gamepad-2" as const,
    emphasized: true,
  },
  {
    id: "vote",
    title: "Vote",
    meta: "Daily rewards",
    href: "#vote",
    icon: "thumbs-up" as const,
    emphasized: false,
  },
  {
    id: "discord",
    title: "Discord",
    meta: "Community hub",
    href: "#discord",
    icon: "message-circle" as const,
    emphasized: false,
  },
] as const;

export const TRUST_STATS = [
  { label: "Players online", value: "2,400+" },
  { label: "Game modes", value: "12+" },
  { label: "Community", value: "180K+" },
] as const;

export const FLOATING_BADGES = [
  { label: "Java + Bedrock", icon: "layers" as const },
  { label: "2.4K online", icon: "users" as const },
  { label: "Anti Pay-to-Win", icon: "shield" as const },
] as const;

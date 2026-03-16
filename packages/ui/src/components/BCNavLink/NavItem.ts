interface BCNavLinkItem {
  title: string;
  path: string;
  url: string;
  target: string;
  id?: string;
}

export interface BCNavItem {
  title: string;
  path: string;
  target?: string;
  items?: BCNavLinkItem[];
  id?: string;
}

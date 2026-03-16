export interface BCFooterLink {
  title: string;
  model: string;
  url: string;
  target?: string;
}

export interface BCFooterMain {
  disclosure: string;
  scrollTopText: string;
  disclosureLinks: BCFooterLink[];
}

export interface BCFooterSection {
  title: string;
  model: string;
  footerLinks: BCFooterLink[];
  onLinkClick?: (link: BCFooterLink) => void;
}

export interface BCFooterProps {
  footerMain?: BCFooterMain;
  footerSections?: BCFooterSection[];
  onLinkClick?: (link: BCFooterLink) => void;
}

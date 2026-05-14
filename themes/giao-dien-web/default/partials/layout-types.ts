export interface SiteLogo {
	url: string;
	alt?: string;
}

export interface NavItem {
	label: string;
	url: string;
	target?: string;
}

export interface PrimaryMenu {
	items: NavItem[];
}

export interface FooterColumn {
	heading: string;
	menu: { items: NavItem[] };
}

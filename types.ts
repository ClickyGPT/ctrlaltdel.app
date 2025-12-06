export interface Tool {
  name: string;
  description: string;
  logo: string;
  category: string;
  tags: string[];
  featuredBadge?: string;
  url: string;
}

export interface CategoryData {
  id: string;
  title: string;
  icon: string;
  tools: Tool[];
}

export interface Stats {
  count: string;
  label: string;
}
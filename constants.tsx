
import React from 'react';
import { Truck, Package, Globe, ShieldCheck, Zap, BarChart3, Search, MessageSquareCode } from 'lucide-react';
import { Service, Product } from './types';

export const SERVICES: Service[] = [
  {
    id: 'sourcing',
    title: 'Product Sourcing',
    description: 'We find the best quality manufacturers in China (Alibaba, 1688, Canton Fair) at the most competitive prices.',
    icon: 'Search'
  },
  {
    id: 'shipping',
    title: 'Door-to-Door Shipping',
    description: 'Hassle-free shipping from any city in China directly to your warehouse or shop in Bangladesh.',
    icon: 'Truck'
  },
  {
    id: 'customs',
    title: 'Customs Clearance',
    description: 'Complete handling of documentation and customs duties. No hidden charges, no surprises.',
    icon: 'ShieldCheck'
  },
  {
    id: 'lc',
    title: 'Payment & LC Support',
    description: 'Secure payment solutions to your Chinese suppliers. Support for LC and TT transfers.',
    icon: 'Zap'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Smart Home Gadgets',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/electronics/600/400',
    description: 'High-demand electronics and smart home solutions for the Bangladeshi market.'
  },
  {
    id: '2',
    name: 'Industrial Machinery',
    category: 'Industry',
    image: 'https://picsum.photos/seed/machine/600/400',
    description: 'Spare parts and full machinery for textile, food processing, and manufacturing.'
  },
  {
    id: '3',
    name: 'Fashion & Apparel',
    category: 'Lifestyle',
    image: 'https://picsum.photos/seed/fashion/600/400',
    description: 'Trending designs and high-quality fabrics sourced from Guangzhou and Yiwu.'
  }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Truck: <Truck className="w-6 h-6" />,
  Package: <Package className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Search: <Search className="w-6 h-6" />,
  MessageSquareCode: <MessageSquareCode className="w-6 h-6" />
};

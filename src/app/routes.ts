import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { MagentaHome } from './pages/MagentaHome';
import { PartyBuilder } from './pages/PartyBuilder';
import { Services } from './pages/Services';
import { Inspiration } from './pages/Inspiration';
import { Themes } from './pages/Themes';
import { KidsThemes } from './pages/KidsThemes';
import { AdultsThemes } from './pages/AdultsThemes';
import { ThemeDetail } from './pages/ThemeDetail';
import { Catalog } from './pages/Catalog';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetail } from './pages/ProductDetail';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { CelebrationTypes } from './pages/CelebrationTypes';
import { ColorPage } from './pages/ColorPage';
import { LicensedThemes } from './pages/LicensedThemes';
import { Search } from './pages/Search';
import { Checkout } from './pages/Checkout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: MagentaHome },
      { path: 'search', Component: Search },
      { path: 'checkout', Component: Checkout },
      { path: 'party-builder', Component: PartyBuilder },
      { path: 'themes', Component: Themes },
      { path: 'themes/kids', Component: KidsThemes },
      { path: 'themes/kids/licensed', Component: LicensedThemes },
      { path: 'themes/adults', Component: AdultsThemes },
      { path: 'themes/:themeSlug', Component: ThemeDetail },
      { path: 'services', Component: Services },
      { path: 'inspiration', Component: Inspiration },
      { path: 'blog', Component: Blog },
      { path: 'blog/:slug', Component: BlogPost },
      { path: 'catalog', Component: Catalog },
      { path: 'catalog/:categorySlug', Component: CategoryPage },
      { path: 'catalog/:categorySlug/:subcategorySlug', Component: CategoryPage },
      { path: 'product/:productId', Component: ProductDetail },
      { path: 'celebrations', Component: CelebrationTypes },
      { path: 'celebrations/:categorySlug', Component: CelebrationTypes },
      { path: 'celebrations/:categorySlug/:subcategorySlug', Component: CelebrationTypes },
      { path: 'celebrations/:categorySlug/:subcategorySlug/:subSubcategorySlug', Component: CelebrationTypes },
      { path: 'colors', Component: ColorPage },
      { path: 'colors/:colorSlug', Component: ColorPage },
    ],
  },
]);
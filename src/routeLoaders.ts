export const PRODUCTS_PATH = '/products';
export const ABOUT_PATH = '/about';
export const BLOG_PATH = '/blog';
export const CONTACT_PATH = '/contact';
export const WISHLIST_PATH = '/wishlist';
export const SITEMAP_PATH = '/sitemap';

export const routeLoaders = {
  home: () => import('./pages/Home'),
  about: () => import('./pages/About'),
  products: () => import('./pages/Products'),
  blog: () => import('./pages/Blog'),
  contact: () => import('./pages/Contact'),
  wishlist: () => import('./pages/WishlistRoute'),
  sitemap: () => import('./pages/Sitemap'),
};

const routePrefetchers: Record<string, () => Promise<unknown>> = {
  '/': routeLoaders.home,
  [ABOUT_PATH]: routeLoaders.about,
  [PRODUCTS_PATH]: routeLoaders.products,
  [BLOG_PATH]: routeLoaders.blog,
  [CONTACT_PATH]: routeLoaders.contact,
  [WISHLIST_PATH]: routeLoaders.wishlist,
  [SITEMAP_PATH]: routeLoaders.sitemap,
};

export function prefetchRoute(path: string) {
  const loadRoute = routePrefetchers[path];
  if (loadRoute) {
    void loadRoute().catch((error: unknown) => {
      console.error(`Failed to preload route "${path}"`, error);
    });
  }
}

export function prefetchRoutes() {
  for (const [path, loadRoute] of Object.entries(routePrefetchers)) {
    void loadRoute().catch((error: unknown) => {
      console.error(`Failed to preload route "${path}"`, error);
    });
  }
}

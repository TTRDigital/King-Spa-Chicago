// The SiteGround static export: only the posts known at build time (see view.tsx).
export { generateStaticParams, generateMetadata, PostPage as default } from "./view";
export const dynamicParams = false;

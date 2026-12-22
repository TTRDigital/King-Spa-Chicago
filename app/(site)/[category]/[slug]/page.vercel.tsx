// Vercel (TTR-3984): a post not built yet still opens, so a new draft post shows in a TTR OS draft preview. A published post
// that isn't in the build is found the same way; an address with no post is still a 404 (view.tsx notFound).
export { generateStaticParams, generateMetadata, PostPage as default } from "./view";
export const dynamicParams = true;

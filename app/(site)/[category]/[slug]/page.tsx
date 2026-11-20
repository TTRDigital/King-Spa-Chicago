import { notFound } from "next/navigation";
import { getPage, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostView } from "@/components/pages/Post";
import { DraftPostView } from "@/components/pages/DraftPost";
import { draftPosts } from "@/lib/data/drafts";

/**
 * Blog posts at /<category>/<slug>/, the old WordPress permalink shape (/uncategorized/the-authentic-korean-spa-experience/).
 * Draft articles waiting for approval (lib/data/drafts.ts) use the same URL shape and are noindex.
 */
export const dynamicParams = false;

type Params = Promise<{ category: string; slug: string }>;

export async function generateStaticParams() {
  const posts = await getPosts();
  const params = posts.map((p) => ({ category: p.category, slug: p.slug }));
  for (const d of draftPosts) if (!posts.some((p) => p.slug === d.slug)) params.push({ category: d.category, slug: d.slug });
  return params;
}

async function find(params: Params) {
  const { category, slug } = await params;
  const post = (await getPosts()).find((p) => p.category === category && p.slug === slug);
  const draft = post ? undefined : draftPosts.find((d) => d.category === category && d.slug === slug);
  return { post, draft };
}

export async function generateMetadata({ params }: { params: Params }) {
  const { post, draft } = await find(params);
  if (post) return pageMetadata(post.seo, `/${post.category}/${post.slug}/`, post.image);
  if (draft) return pageMetadata(draft.seo, `/${draft.category}/${draft.slug}/`, draft.image, true);
  return {};
}

export default async function Page({ params }: { params: Params }) {
  const { post, draft } = await find(params);
  if (!post && !draft) notFound();
  const [blog, posts] = await Promise.all([getPage("blogPage"), getPosts()]);
  if (draft) {
    const path = `/${draft.category}/${draft.slug}/`;
    return (
      <>
        <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: draft.title, path }])} />
        <JsonLd data={articleSchema(draft, path)} />
        <JsonLd data={faqPageSchema(draft.faq)} />
        <DraftPostView post={draft} blog={blog} />
      </>
    );
  }
  const p = post!;
  const path = `/${p.category}/${p.slug}/`;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: p.title, path }])} />
      <PostView post={p} blog={blog} posts={posts} />
    </>
  );
}

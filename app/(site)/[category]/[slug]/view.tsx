import { notFound } from "next/navigation";
import { getContentPages, getPage, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostView } from "@/components/pages/Post";
import { ContentPageView } from "@/components/pages/ContentPage";
import { contentBreadcrumbs } from "@/lib/data/contentPage";

/** Blog posts at /<category>/<slug>/, the old WordPress permalink shape (/uncategorized/the-authentic-korean-spa-experience/), and pages written in
 *  TTR OS at /<section>/<page>/ (the engine uses /korean-spa/<page>/) (TTR-3984; a blog post wins an address both claim). Shared by page.static.tsx (the SiteGround export: only what is
 *  published at build time) and page.vercel.tsx (Vercel: a new draft post or page opens in a TTR OS preview). */
export async function generateStaticParams() {
  const [posts, pages] = await Promise.all([getPosts(), getContentPages()]);
  const taken = new Set(posts.map((p) => `/${p.category}/${p.slug}/`));
  return [
    ...posts.map((p) => ({ category: p.category, slug: p.slug })),
    ...pages.filter((p) => !taken.has(p.path)).map((p) => { const [, category, slug] = p.path.split("/"); return { category, slug }; }),
  ];
}

async function find(params: Promise<{ category: string; slug: string }>) {
  const { category, slug } = await params;
  const post = (await getPosts()).find((p) => p.category === category && p.slug === slug);
  if (post) return { post, page: null };
  const page = (await getContentPages()).find((p) => p.path === `/${category}/${slug}/`);
  return page ? { post: null, page } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const found = await find(params);
  if (!found) return {};
  if (found.page) return pageMetadata(found.page.seo, found.page.path, found.page.image ?? undefined);
  const { post } = found;
  return pageMetadata(post.seo, `/${post.category}/${post.slug}/`, post.image);
}

export async function PostPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const found = await find(params);
  if (!found) notFound();
  if (found.page) {
    const page = found.page;
    return (
      <>
        <JsonLd data={breadcrumbSchema(contentBreadcrumbs(page))} />
        <ContentPageView page={page} />
      </>
    );
  }
  const { post } = found;
  const [blog, posts] = await Promise.all([getPage("blogPage"), getPosts()]);
  const path = `/${post.category}/${post.slug}/`;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: post.title, path }])} />
      <PostView post={post} blog={blog} posts={posts} />
    </>
  );
}

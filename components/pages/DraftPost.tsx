import Image from "next/image";
import Link from "next/link";
import type { blogPage } from "@/lib/data/pages/blog";
import type { DraftPost } from "@/lib/data/drafts";
import { images } from "@/lib/data/images";
import { postDate } from "@/components/sections/postDate";
import { PostToc } from "@/components/sections/PostToc";
import { Inline } from "@/components/ui/RichText";

const anchor = (i: number) => `section-${i + 1}`;
const linkCls = "[&_a]:text-rust [&_a]:underline [&_a]:underline-offset-2";

/**
 * A draft article in the blog post design (red banner, contents column, byline,
 * featured image, CTA box, author box), with real headings, links and an FAQ.
 * Used for pieces waiting for approval (lib/data/drafts.ts); they are noindex.
 */
export function DraftPostView({ post, blog }: { post: DraftPost; blog: typeof blogPage }) {
  const t = blog.post;
  const lion = images.subtract;
  const toc = [...post.sections.map((s, i) => ({ label: s.heading, href: `#${anchor(i)}` })), { label: "Frequently asked questions", href: "#faq" }];
  return (
    <>
      <section className="banner-red h-[526px] bg-cover bg-left-top pt-[244px] text-center md:h-[613px]">
        <p className="font-sans text-[32px] leading-[32px] font-medium text-sand">{t.bannerKorean}</p>
        <p className="mt-[20px] font-recoleta text-[56px] leading-[60px] font-medium text-white md:text-[73px] md:leading-[73px]">{t.heading}</p>
      </section>

      <section className="bg-cream px-[15px] py-[50px] md:px-0">
        <div className="md:mx-auto md:flex md:max-w-[1400px]">
          <div className="px-[10px] md:w-[29.65%] md:shrink-0 md:pr-[30px]">
            <div className="mx-auto w-[195px] max-w-full">
              <PostToc title={t.tocTitle} items={toc} />
            </div>
          </div>

          <article className="px-[10px] md:w-[70%] md:shrink-0">
            <h1 className="mt-[17px] font-recoleta text-[34px] leading-[40px] font-medium text-maroon md:text-[44px] md:leading-[50px]">{post.title}</h1>

            <div className="mt-[17px] flex items-start">
              <div className="relative h-[35px] w-[35px] shrink-0">
                <Image src={t.bylineIcon.src} alt={t.bylineIcon.alt} width={t.bylineIcon.width} height={t.bylineIcon.height} unoptimized className="absolute top-0 left-[-6px] h-[35px] w-[32px] max-w-none" />
              </div>
              <div className="ml-[10px] flex-1">
                <p className="font-mulish text-[12px] leading-[14.4px] font-normal text-[#022a3e]">{post.authorName}</p>
                <p className="font-mulish text-[10px] leading-[15px] text-[#929292]">Updated {postDate(post.date).date}</p>
              </div>
            </div>

            <p className={`mt-[20px] font-sans text-[18px] leading-[28px] text-body ${linkCls}`}>
              <Inline text={post.intro} />
            </p>

            <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="(max-width: 1024px) 100vw, 960px" priority fetchPriority="high" className="mt-[20px] h-[280px] w-full object-cover md:h-[500px]" />

            <div className={`mt-[20px] font-sans text-[16px] leading-[26px] text-body ${linkCls}`}>
              {post.sections.map((s, i) => (
                <section key={s.heading} id={anchor(i)} className="scroll-mt-[120px]">
                  <h2 className="mt-[34px] mb-[14px] font-recoleta text-[26px] leading-[32px] font-medium text-maroon md:text-[30px] md:leading-[36px]">{s.heading}</h2>
                  {s.blocks.map((b, j) =>
                    b.type === "p" ? (
                      <p key={j} className="mb-[14.4px]">
                        <Inline text={b.text} />
                      </p>
                    ) : (
                      <ul key={j} className="mb-[14.4px] list-disc space-y-[8px] pl-[22px]">
                        {b.items.map((item) => (
                          <li key={item}>
                            <Inline text={item} />
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </section>
              ))}

              <section id="faq" className="scroll-mt-[120px]">
                <h2 className="mt-[34px] mb-[14px] font-recoleta text-[26px] leading-[32px] font-medium text-maroon md:text-[30px] md:leading-[36px]">Frequently asked questions</h2>
                {post.faq.map((f) => (
                  <div key={f.question} className="mb-[18px]">
                    <h3 className="font-mulish text-[17px] leading-[24px] font-bold text-[#022a3e]">{f.question}</h3>
                    <p className="mt-[6px]">
                      <Inline text={f.answer} />
                    </p>
                  </div>
                ))}
              </section>

              <p className="mt-[24px] font-semibold">
                <Inline text={post.closing} />
              </p>
            </div>

            <div className="mt-[34px] rounded-[22px] bg-rust px-[24px] pt-[40px] pb-[60px] text-center text-white md:p-[30px] lg:px-[50px] lg:py-[60px]">
              <h2 className="font-recoleta text-[30px] leading-[32px] font-normal lg:text-[34px] lg:leading-[34px]">Come to Heal &amp; Feel</h2>
              <div className="mt-[20px] font-mulish text-[14px] leading-[21px] md:px-[10%] lg:px-[7%] lg:text-[15px] lg:leading-[22.5px]">Spa. Sauna. Bathhouse. An authentic Korean jjimjilbang in Niles, near Chicago.</div>
              <Link href="/e-coupon/" className="mt-[30px] inline-block rounded-[4px] border border-maroon bg-maroon p-[18px] font-mulish text-[14px] leading-[14px] font-bold text-white uppercase transition-all duration-300 hover:border-[#00aaff] hover:bg-white hover:text-[#00aaff] md:px-[20px] md:py-[15px] lg:mt-[20px]">
                <span className="block text-center">Get the e-coupon</span>
              </Link>
            </div>

            <div className="mt-[40px] px-[10px] pb-[19px] md:flex md:items-start md:px-0 md:pb-[10px]">
              <div className="pr-[58px] md:w-[22%] md:shrink-0">
                <Image src={lion.src} alt={lion.alt} width={lion.width} height={lion.height} unoptimized className="mx-auto h-auto w-full max-w-[107px]" />
              </div>
              <div className="mt-[10px] md:flex-1 md:px-[10px]">
                <p className="font-mulish text-[14px] leading-[25.2px] text-[#022a3e] md:text-[16px] md:leading-[28.8px]">{t.authorIntro}</p>
                <p className="-mt-[5.6px] font-mulish text-[20px] leading-[25.6px] font-bold text-[#022a3e] md:text-[24px] md:leading-[30.72px]">{post.authorName}</p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

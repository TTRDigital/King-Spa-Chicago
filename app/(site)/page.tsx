import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { HomeV2 } from "@/components/v2/HomeV2";

const PATH = "/";

export async function generateMetadata() {
  const page = await getPage("homePage");
  return pageMetadata(page.seo, PATH);
}

export default async function Page() {
  const [page, pricing, eCoupon] = await Promise.all([getPage("homePage"), getPage("pricingPage"), getPage("eCouponPage")]);
  return <HomeV2 data={page} pricing={pricing} eCoupon={eCoupon} />;
}

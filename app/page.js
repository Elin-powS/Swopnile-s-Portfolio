import HomeClient from "@/Components/HomeClient";
import { getContent } from "@/lib/content/store";

// Static page, rebuilt in the background at most every 5 minutes and
// immediately whenever content is saved from /admin (revalidatePath("/")).
export const revalidate = 300;

export default async function Home() {
  const content = await getContent();
  return <HomeClient content={content} />;
}

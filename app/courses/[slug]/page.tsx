import CourseOptionsClient from "./CourseOptionsClient";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  console.log("✅ FIXED SLUG:", slug);

  return <CourseOptionsClient course={slug} />;
}
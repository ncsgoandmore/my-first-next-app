import Link from "next/link";

const courses: Record<string, { title: string; lessons: number }> = {
  "1": { title: "Next.js App Router", lessons: 12 },
  "2": { title: "TypeScript", lessons: 10 },
  "3": { title: "React", lessons: 14 },
};

export default async function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courses[courseId];
  return <main><h1>{course ? course.title : "Курс не найден"}</h1><div className="card"><p>Динамический параметр courseId: {courseId}</p>{course && <p>Количество занятий: {course.lessons}</p>}<Link href="/courses">Все курсы</Link></div></main>;
}

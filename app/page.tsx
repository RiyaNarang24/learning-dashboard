import { supabase } from "@/lib/supabase";
import { Course } from "@/types/course";
import Sidebar from "@/components/Sidebar";
import HeroTile from "@/components/HeroTile";
import CourseCard from "@/components/CourseCard";
import ActivityTile from "@/components/ActivityTile";
async function getCourses(){
  const {data,error}=await supabase.from("courses").select("*");
  if(error){
    throw new Error(error.message);
  }
  return data as Course[];
}
export default async function Home() {
  const courses = await getCourses();
console.log(courses);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="flex flex-col lg:grid lg:grid-cols-[220px_1fr]">
      <Sidebar/>
<section className="min-w-0 p-6 space-y-6">
  <HeroTile/>
<div className="grid gap-4 md:grid-cols-2">
      {courses.map((course,index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
      </div>
      <ActivityTile/>
      </section>
      </div>
    </main>
  );
}
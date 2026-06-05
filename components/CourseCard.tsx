"use client";
import {Course} from "@/types/course";
import { motion } from "framer-motion";
import {
  Rocket,
  Code,
  Braces,
  Sparkles,
} from "lucide-react";
const icons={
    Rocket,Code,Braces,Sparkles,
};

type CourseCardProps={
    course:Course;
    index:number;
};

export default function CourseCard({course,index,}: CourseCardProps) {
    const Icon=icons[course.icon_name as keyof typeof icons];
    return(
        <motion.article whileHover={{scale:1.02,}} transition={{delay:index*0.15 , type:"spring",stiffness:300,damping:20}} initial={{opacity:0, y:20,}}
        animate={{opacity:1, y:0,}} className="rounded-3xl border border-zinc-800 p-6 bg-zinc-900/50">
            <Icon size={24}
            className="text-emerald-400" />
            <h3>{course.title}</h3>
            <p className="mt-2 text-zinc-400">{course.progress}% complete</p>
            <div className="mt-4 h-2 rounded-full bg-zinc-800">
        <motion.div
          className="h-2 rounded-full bg-white"
           initial={{
           width:0,}}
           animate={{
            width: `${course.progress}%`,
           }}
            transition={{
                duration:1,
                delay:index*0.15,
            }}
        />
      </div>
        </motion.article>
    );
}
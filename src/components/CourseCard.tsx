import React from 'react';
import { Course } from '../types';
import { Clock, Star, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm">
            {course.category}
          </span>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-1 text-amber-400 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-current" />
          ))}
          <span className="text-xs font-medium text-slate-400 ml-1">(4.9)</span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
          {course.title}
        </h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-2">
          {course.description}
        </p>
        
        <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {course.duration}
          </div>
          <div className="text-xs text-slate-400">
            By <span className="font-medium text-slate-600">{course.instructor}</span>
          </div>
        </div>
        
        <div className="mt-6 flex items-center justify-between">
          <div className="text-xl font-bold text-slate-900">
            ${course.price}
          </div>
          <button className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600 transition-all">
            Buy Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

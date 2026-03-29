import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, setDoc, doc } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { useCart } from '../App';
import { ShoppingCart, CheckCircle2, Database, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Course } from '../types';

const INITIAL_COURSES: Course[] = [
  {
    id: 'gcsi-001',
    title: 'Clinical Supervision Training',
    description: 'Master the art of clinical supervision with our flagship 8-week intensive program. Designed for senior practitioners.',
    instructor: 'Dr. Sarah Jenkins',
    price: 899,
    duration: '40 Hours',
    category: 'Certification',
    thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
    accessCode: 'SUPV-2026-X1',
  },
  {
    id: 'gcsi-002',
    title: 'Addiction Counselors Exam Prep',
    description: 'Comprehensive preparation for the addiction counselors examination, covering core competencies and test-taking strategies.',
    instructor: 'Dr. Michael Chen',
    price: 249,
    duration: '6 Hours',
    category: 'Exam Prep',
    thumbnail: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    accessCode: 'ADDC-EXAM-99',
  },
  {
    id: 'gcsi-003',
    title: 'Board-Approved CEU Trainings',
    description: 'Stay current with board-approved continuing education units covering ethics, multiculturalism, and clinical excellence.',
    instructor: 'Dr. Elena Rodriguez',
    price: 349,
    duration: '12 Hours',
    category: 'CEU',
    thumbnail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800',
    accessCode: 'CEU-BOARD-NC',
  },
];

export function Catalog() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart } = useCart();
  const isAdmin = auth.currentUser?.email === 'ruff4life@gmail.com';

  useEffect(() => {
    const coursesPath = 'courses';
    const q = query(collection(db, coursesPath));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const courseData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Course[];
      setCourses(courseData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, coursesPath);
    });

    return () => unsubscribe();
  }, []);

  const seedDatabase = async () => {
    try {
      for (const course of INITIAL_COURSES) {
        const coursePath = `courses/${course.id}`;
        try {
          await setDoc(doc(db, 'courses', course.id), course);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, coursePath);
        }
      }
      alert('Database seeded successfully!');
    } catch (error) {
      console.error('Error seeding database:', error);
      // If it was a Firestore error, it's already thrown by handleFirestoreError
      if (!(error instanceof Error && error.message.startsWith('{'))) {
        alert('Failed to seed database.');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <section id="catalog" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-navy tracking-tight">
              Professional <span className="text-gold italic font-serif">Curriculum</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Evidence-based training modules designed to elevate your clinical supervision practice to the gold standard.
            </p>
          </div>
          
          {isAdmin && (
            <button
              onClick={seedDatabase}
              className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 transition-all"
            >
              <Database className="h-4 w-4" />
              Seed Database
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const isInCart = cart.some(item => item.id === course.id);
            
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group flex flex-col overflow-hidden rounded-[2rem] bg-white border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-white/90 backdrop-blur-md px-4 py-1 text-xs font-bold uppercase tracking-widest text-navy shadow-sm">
                      {course.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-xl font-bold text-navy leading-tight mb-3">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-3 mb-6">
                    {course.description}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{course.duration}</div>
                      <div className="text-2xl font-black text-navy mt-1">${course.price}</div>
                    </div>
                    
                    <button
                      onClick={() => addToCart(course)}
                      disabled={isInCart}
                      className={clsx(
                        "flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 shadow-lg",
                        isInCart 
                          ? "bg-emerald-500 text-white cursor-default" 
                          : "bg-gold text-white hover:bg-gold/90 hover:-translate-y-1"
                      )}
                    >
                      {isInCart ? <CheckCircle2 className="h-6 w-6" /> : <ShoppingCart className="h-6 w-6" />}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function clsx(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

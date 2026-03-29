import { useEffect, useState } from 'react';
import { doc, onSnapshot, setDoc, collection, query, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../App';
import { BookOpen, GraduationCap, Clock, ShieldCheck, LogIn, Loader2, Mail, Key, Receipt, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Notification } from '../types';

export function Dashboard() {
  const { user, login } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'courses' | 'notifications'>('courses');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const userDocRef = doc(db, 'users', user.uid);
    const userPath = `users/${user.uid}`;
    
    const unsubscribeProfile = onSnapshot(userDocRef, async (snapshot) => {
      if (snapshot.exists()) {
        setProfile(snapshot.data() as UserProfile);
      } else {
        const newProfile: UserProfile = {
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'Clinical Professional',
          enrolledCourses: [],
          purchasedCourses: [],
        };
        try {
          await setDoc(userDocRef, newProfile);
          setProfile(newProfile);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, userPath);
        }
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, userPath);
    });

    // Listen for notifications (simulated emails)
    const notificationsPath = 'notifications';
    const notificationsQuery = query(
      collection(db, notificationsPath),
      where('userId', '==', user.uid)
    );

    const unsubscribeNotifications = onSnapshot(notificationsQuery, (snapshot) => {
      const notifs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Notification[];
      // Sort client-side to avoid index requirements
      notifs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setNotifications(notifs);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, notificationsPath);
    });

    return () => {
      unsubscribeProfile();
      unsubscribeNotifications();
    };
  }, [user]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-sky-soft">
        <Loader2 className="h-12 w-12 animate-spin text-gold" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-sky-soft flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-12 text-center border border-white"
        >
          <div className="h-20 w-20 bg-gold/10 rounded-3xl flex items-center justify-center text-gold mx-auto mb-8">
            <ShieldCheck className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold text-navy mb-4">Secure Member Portal</h1>
          <p className="text-slate-600 mb-10 leading-relaxed">
            Access your professional certifications, transcripts, and live supervision cohorts. 
            Please sign in with your clinical credentials.
          </p>
          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 rounded-2xl bg-navy px-8 py-5 text-lg font-bold text-white shadow-xl hover:bg-navy/90 transition-all group"
          >
            <LogIn className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            Member Login
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-soft pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-navy tracking-tight">
              Welcome, <span className="text-gold italic font-serif">{profile?.displayName}</span>
            </h1>
            <p className="mt-2 text-lg text-slate-600">
              Your Professional Development Dashboard
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-white">
            <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Certification Status</div>
              <div className="text-sm font-bold text-navy">Active Practitioner</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <StatCard icon={BookOpen} label="Enrolled Courses" value={profile?.enrolledCourses.length || 0} />
          <StatCard icon={Mail} label="Simulated Emails" value={notifications.length} />
          <StatCard icon={ShieldCheck} label="Certifications" value="2" />
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-white overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex gap-8">
              <button 
                onClick={() => setActiveTab('courses')}
                className={`text-lg font-bold transition-colors pb-1 border-b-2 ${activeTab === 'courses' ? 'text-navy border-gold' : 'text-slate-400 border-transparent hover:text-navy'}`}
              >
                My Learning Path
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`text-lg font-bold transition-colors pb-1 border-b-2 ${activeTab === 'notifications' ? 'text-navy border-gold' : 'text-slate-400 border-transparent hover:text-navy'}`}
              >
                Simulated Emails
              </button>
            </div>
          </div>
          
          <div className="p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'courses' ? (
                <motion.div
                  key="courses"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {(!profile?.purchasedCourses || profile.purchasedCourses.length === 0) ? (
                    <div className="text-center py-12">
                      <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4">
                        <BookOpen className="h-8 w-8" />
                      </div>
                      <p className="text-slate-500 font-medium">You haven't purchased any courses yet.</p>
                      <a href="/catalog" className="inline-block mt-4 text-gold font-bold hover:underline">Browse the Catalog</a>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {profile.purchasedCourses.map((course) => (
                        <div key={course.orderId} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-navy">
                                <BookOpen className="h-6 w-6" />
                              </div>
                              <div>
                                <div className="font-bold text-navy text-lg">{course.title}</div>
                                <div className="text-xs text-slate-500 flex items-center gap-2">
                                  <span>Order ID: {course.orderId}</span>
                                  <span>•</span>
                                  <span>Purchased: {new Date(course.purchaseDate).toLocaleDateString()}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="bg-gold/10 text-gold px-4 py-2 rounded-xl flex items-center gap-2 border border-gold/20">
                                <Key className="h-4 w-4" />
                                <span className="font-mono font-bold">{course.accessCode}</span>
                              </div>
                              <button className="rounded-xl bg-navy px-6 py-2 text-sm font-bold text-white shadow-sm hover:bg-navy/90 transition-colors">
                                Access Classroom
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {notifications.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4">
                        <Mail className="h-8 w-8" />
                      </div>
                      <p className="text-slate-500 font-medium">No simulated emails found.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {notifications.map((notif) => (
                        <div key={notif.id} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex items-start gap-4">
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${notif.type === 'receipt' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                              {notif.type === 'receipt' ? <Receipt className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h3 className="font-bold text-navy">{notif.subject}</h3>
                                <span className="text-xs text-slate-400">{new Date(notif.timestamp).toLocaleString()}</span>
                              </div>
                              <div className="text-sm text-slate-600 whitespace-pre-line bg-slate-50 p-4 rounded-xl mt-2 border border-slate-100">
                                {notif.body}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any, label: string, value: string | number }) {
  return (
    <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-white flex items-center gap-6">
      <div className="h-16 w-16 rounded-2xl bg-navy text-white flex items-center justify-center shadow-lg">
        <Icon className="h-8 w-8" />
      </div>
      <div>
        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{label}</div>
        <div className="text-3xl font-black text-navy mt-1">{value}</div>
      </div>
    </div>
  );
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  duration: string;
  thumbnail: string;
  category: string;
  accessCode?: string; // Unique code for Google Classroom
}

export interface PurchasedCourse {
  courseId: string;
  title: string;
  orderId: string;
  purchaseDate: string;
  amountPaid: number;
  accessCode: string;
}

export interface Notification {
  id: string;
  userId: string;
  subject: string;
  body: string;
  type: 'receipt' | 'onboarding';
  timestamp: string;
  read: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  enrolledCourses: string[]; // IDs of courses
  purchasedCourses: PurchasedCourse[];
}

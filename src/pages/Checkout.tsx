import { useState, FormEvent } from 'react';
import { useCart, useAuth } from '../App';
import { ShoppingBag, CreditCard, ShieldCheck, ArrowRight, Trash2, Loader2, CheckCircle2, Mail, User, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { doc, updateDoc, arrayUnion, collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { PurchasedCourse, Notification } from '../types';

export function Checkout() {
  const { cart, removeFromCart, clearCart } = useCart();
  const { user, login } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [billingInfo, setBillingInfo] = useState({
    fullName: '',
    email: user?.email || '',
    address: '',
    city: '',
    zipCode: '',
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      login();
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2500));

    try {
      const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      const purchaseDate = new Date().toISOString();
      
      const newPurchasedCourses: PurchasedCourse[] = cart.map(item => ({
        courseId: item.id,
        title: item.title,
        orderId,
        purchaseDate,
        amountPaid: item.price,
        accessCode: item.accessCode || `GCSI-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      }));

      // Update user's enrolled and purchased courses in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      const userPath = `users/${user.uid}`;
      try {
        await updateDoc(userDocRef, {
          enrolledCourses: arrayUnion(...cart.map(item => item.id)),
          purchasedCourses: arrayUnion(...newPurchasedCourses)
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }

      // Step 2: Automated Receipt Email (Simulated)
      for (const purchased of newPurchasedCourses) {
        const receiptPath = 'notifications';
        const receiptNotification: Notification = {
          id: `receipt-${purchased.courseId}-${Date.now()}`,
          userId: user.uid,
          subject: `Your Receipt from GCSI - ${purchased.title}`,
          body: `
            Thank you for your purchase!
            
            Order Details:
            Order ID: ${purchased.orderId}
            Date: ${new Date(purchased.purchaseDate).toLocaleDateString()}
            Amount Paid: $${purchased.amountPaid}
            
            We are thrilled to have you join us at the Global Clinical Supervision Institute.
          `,
          type: 'receipt',
          timestamp: new Date().toISOString(),
          read: false,
        };
        try {
          await addDoc(collection(db, 'notifications'), receiptNotification);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, receiptPath);
        }

        // Step 3: Access Onboarding Email (Simulated)
        const onboardingPath = 'notifications';
        const onboardingNotification: Notification = {
          id: `onboarding-${purchased.courseId}-${Date.now()}`,
          userId: user.uid,
          subject: `Action Required: Access Your Training on Google Classroom`,
          body: `
            Welcome to the course! Here is how you can access your training:
            
            1. Log in to Google Classroom.
            2. Click the "+" icon and select "Join Class."
            3. Enter your unique access code: ${purchased.accessCode}
            4. If you have trouble, contact admissions@gcsi.edu.
            
            We look forward to your participation!
          `,
          type: 'onboarding',
          timestamp: new Date().toISOString(),
          read: false,
        };
        try {
          await addDoc(collection(db, 'notifications'), onboardingNotification);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, onboardingPath);
        }
      }

      setIsSuccess(true);
      clearCart();
    } catch (error) {
      console.error('Error updating enrollment:', error);
      alert('Payment successful, but enrollment failed. Please contact support.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-sky-soft pt-32 pb-24 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-12 text-center border border-white"
        >
          <div className="h-24 w-24 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-emerald-200">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold text-navy mb-4">Enrollment Confirmed</h1>
          <p className="text-slate-600 mb-10 leading-relaxed">
            Congratulations! You are now enrolled in your selected GCSI modules. 
            Check your dashboard for access instructions and receipts.
          </p>
          <a
            href="/dashboard"
            className="w-full inline-flex items-center justify-center gap-3 rounded-2xl bg-navy px-8 py-5 text-lg font-bold text-white shadow-xl hover:bg-navy/90 transition-all"
          >
            Go to My Dashboard
            <ArrowRight className="h-5 w-5" />
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-soft pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-12 w-12 bg-navy text-white rounded-2xl flex items-center justify-center shadow-lg">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h1 className="text-4xl font-bold text-navy tracking-tight">Secure Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="space-y-8">
              {/* Billing Information Form */}
              <div className="bg-white rounded-[2.5rem] shadow-xl border border-white overflow-hidden p-8">
                <h2 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
                  <User className="h-5 w-5 text-gold" />
                  Billing Information
                </h2>
                <form id="checkout-form" onSubmit={handlePayment} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={billingInfo.fullName}
                      onChange={(e) => setBillingInfo({ ...billingInfo, fullName: e.target.value })}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
                      placeholder="Dr. Jane Smith"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={billingInfo.email}
                      onChange={(e) => setBillingInfo({ ...billingInfo, email: e.target.value })}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Street Address</label>
                    <input
                      type="text"
                      required
                      value={billingInfo.address}
                      onChange={(e) => setBillingInfo({ ...billingInfo, address: e.target.value })}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
                      placeholder="123 Clinical Way"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">City</label>
                    <input
                      type="text"
                      required
                      value={billingInfo.city}
                      onChange={(e) => setBillingInfo({ ...billingInfo, city: e.target.value })}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Zip Code</label>
                    <input
                      type="text"
                      required
                      value={billingInfo.zipCode}
                      onChange={(e) => setBillingInfo({ ...billingInfo, zipCode: e.target.value })}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
                      placeholder="10001"
                    />
                  </div>
                </form>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-[2.5rem] shadow-xl border border-white overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-navy">Order Summary</h2>
                </div>
                
                <div className="p-8">
                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-slate-500 font-medium mb-6">Your cart is empty.</p>
                      <a href="/#catalog" className="text-gold font-bold hover:underline">Return to Catalog</a>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 group">
                          <div className="flex items-center gap-4">
                            <img src={item.thumbnail} alt={item.title} className="h-16 w-16 rounded-xl object-cover shadow-sm" referrerPolicy="no-referrer" />
                            <div>
                              <div className="font-bold text-navy">{item.title}</div>
                              <div className="text-xs text-slate-500 uppercase tracking-widest">{item.category}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-lg font-bold text-navy">${item.price}</div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-slate-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-navy rounded-[2.5rem] shadow-2xl p-10 text-white sticky top-32">
              <h2 className="text-2xl font-bold mb-8">Payment Details</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex justify-between text-white/60 font-medium">
                  <span>Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between text-white/60 font-medium">
                  <span>Processing Fee</span>
                  <span>$0.00</span>
                </div>
                <div className="h-px bg-white/10"></div>
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total</span>
                  <span className="text-gold">${total}</span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  256-bit SSL Secure Encryption
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <CreditCard className="h-5 w-5 text-gold" />
                  Stripe & PayPal Verified
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={cart.length === 0 || isProcessing}
                className="w-full flex items-center justify-center gap-3 rounded-2xl bg-gold px-8 py-5 text-lg font-bold text-white shadow-xl hover:bg-gold/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    Processing Securely...
                  </>
                ) : (
                  <>
                    Complete Enrollment
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
              
              {!user && cart.length > 0 && (
                <p className="mt-6 text-center text-sm text-white/40">
                  You will be prompted to sign in before completing enrollment.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

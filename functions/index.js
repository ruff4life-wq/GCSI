const { onRequest } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

admin.initializeApp();

/**
 * Stripe Webhook Listener
 * Listens for checkout.session.completed and updates user's Firestore document.
 */
exports.stripeWebhook = onRequest(async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    // Verify the webhook signature
    event = stripe.webhooks.constructEvent(req.rawBody, sig, endpointSecret);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    // Extract metadata passed during session creation
    const { userId, courseIds, courseTitles, coursePrices } = session.metadata;

    if (!userId) {
      console.error("No userId found in session metadata.");
      return res.status(400).send("No userId found in session metadata.");
    }

    const ids = JSON.parse(courseIds);
    const titles = JSON.parse(courseTitles);
    const prices = JSON.parse(coursePrices);

    const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const purchaseDate = new Date().toISOString();

    const purchasedCourses = ids.map((id, index) => ({
      courseId: id,
      title: titles[index],
      orderId,
      purchaseDate,
      amountPaid: parseFloat(prices[index]),
      accessCode: `GCSI-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    }));

    try {
      const userDocRef = admin.firestore().collection("users").doc(userId);

      // Update user's enrolled and purchased courses
      await userDocRef.update({
        enrolledCourses: admin.firestore.FieldValue.arrayUnion(...ids),
        purchasedCourses: admin.firestore.FieldValue.arrayUnion(...purchasedCourses),
      });

      // Create notifications for each course
      const notificationsBatch = admin.firestore().collection("notifications");
      for (const purchased of purchasedCourses) {
        // Receipt Notification
        await notificationsBatch.add({
          userId,
          subject: `Your Receipt from GCSI - ${purchased.title}`,
          body: `
            Thank you for your purchase!
            
            Order Details:
            Order ID: ${purchased.orderId}
            Date: ${new Date(purchased.purchaseDate).toLocaleDateString()}
            Amount Paid: $${purchased.amountPaid}
            
            We are thrilled to have you join us at the Global Clinical Supervision Institute.
          `,
          type: "receipt",
          timestamp: new Date().toISOString(),
          read: false,
        });

        // Onboarding Notification
        await notificationsBatch.add({
          userId,
          subject: `Action Required: Access Your Training on Google Classroom`,
          body: `
            Welcome to the course! Here is how you can access your training:
            
            1. Log in to Google Classroom.
            2. Click the "+" icon and select "Join Class."
            3. Enter your unique access code: ${purchased.accessCode}
            4. If you have trouble, contact admissions@gcsi.edu.
            
            We look forward to your participation!
          `,
          type: "onboarding",
          timestamp: new Date().toISOString(),
          read: false,
        });
      }

      console.log(`Successfully processed purchase for user ${userId}`);
    } catch (err) {
      console.error(`Firestore Update Error: ${err.message}`);
      return res.status(500).send(`Firestore Update Error: ${err.message}`);
    }
  }

  // Return a 200 response to acknowledge receipt of the event
  res.json({ received: true });
});

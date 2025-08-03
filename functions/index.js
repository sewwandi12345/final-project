// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const stripe = require("stripe")(functions.config().stripe.secret);

admin.initializeApp();

exports.createPaymentIntent = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "User must be signed in");
  }

  const { amount, packageName } = data;
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: "lkr",
    metadata: { packageName, uid: context.auth.uid },
  });

  return { clientSecret: paymentIntent.client_secret, id: paymentIntent.id };
});


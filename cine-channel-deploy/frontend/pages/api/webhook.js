export default async function handler(req, res) {
  // Qui riceverai eventi Stripe (subscription.created ecc.)
  res.status(200).json({ received: true });
}

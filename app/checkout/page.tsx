"use client";
import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import Link from "next/link";

const STEPS = ["Shipping", "Payment", "Review"];

interface ShippingForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface PaymentForm {
  method: "upi" | "card" | "cod";
  upiId?: string;
  cardNumber?: string;
  cardName?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu",
  "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export default function CheckoutPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);

  const [shipping, setShipping] = useState<ShippingForm>({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", pincode: "",
  });

  const [payment, setPayment] = useState<PaymentForm>({
    method: "upi",
  });

  const PLACEHOLDER_COLORS = [
    "#E8DDD0", "#C9D4C5", "#D4C5C0", "#C5C9D4", "#D4CFC5", "#C5D4CE",
  ];

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
        <p className="text-3xl font-light">Your cart is empty</p>
        <Link href="/collections" className="rounded-full bg-black px-8 py-3 text-white transition hover:scale-105">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    clearCart();
    router.push("/order-confirmation");
  };

  const isShippingValid = Object.values(shipping).every((v) => v.trim() !== "");
  const isPaymentValid =
    payment.method === "cod" ||
    (payment.method === "upi" && !!payment.upiId?.trim()) ||
    (payment.method === "card" &&
      !!payment.cardNumber?.trim() &&
      !!payment.cardName?.trim() &&
      !!payment.cardExpiry?.trim() &&
      !!payment.cardCvv?.trim());

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">

      {/* Step Indicator */}
      <div className="mb-12 flex items-center justify-center gap-2 sm:gap-4">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm transition-all ${
                  i < step
                    ? "bg-black text-white"
                    : i === step
                    ? "border-2 border-black text-black font-semibold"
                    : "border border-neutral-300 text-neutral-400"
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span
                className={`hidden text-sm uppercase tracking-widest ${
                  i === step ? "text-black" : "text-neutral-400"
                }`}
              >
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px w-12 ${i < step ? "bg-black" : "bg-neutral-200"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left — Steps */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">

            {/* Step 1 — Shipping */}
            {step === 0 && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="mb-8 text-2xl font-light">Shipping Details</h2>
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">First Name</label>
                      <input
                        value={shipping.firstName}
                        onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                        placeholder="Priya"
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Last Name</label>
                      <input
                        value={shipping.lastName}
                        onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                        placeholder="Sharma"
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Email</label>
                    <input
                      type="email"
                      value={shipping.email}
                      onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                      placeholder="priya@example.com"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Phone</label>
                    <input
                      type="tel"
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Address</label>
                    <input
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      placeholder="12 MG Road, Apt 4B"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">City</label>
                      <input
                        value={shipping.city}
                        onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                        placeholder="Mumbai"
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Pincode</label>
                      <input
                        value={shipping.pincode}
                        onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                        placeholder="400001"
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">State</label>
                    <select
                      value={shipping.state}
                      onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                    >
                      <option value="">Select State</option>
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => setStep(1)}
                  disabled={!isShippingValid}
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-4 text-white transition ${
                    isShippingValid ? "bg-black hover:scale-[1.02]" : "cursor-not-allowed bg-neutral-300"
                  }`}
                >
                  Continue to Payment <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {/* Step 2 — Payment */}
            {step === 1 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="mb-8 text-2xl font-light">Payment Method</h2>

                {/* Method Selector */}
                <div className="space-y-3">
                  {[
                    { id: "upi", label: "UPI", desc: "Pay via UPI ID" },
                    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay" },
                    { id: "cod", label: "Cash on Delivery", desc: "Pay when you receive" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPayment({ method: m.id as PaymentForm["method"] })}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        payment.method === m.id ? "border-black bg-neutral-50" : "border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-4 w-4 rounded-full border-2 ${
                          payment.method === m.id ? "border-black bg-black" : "border-neutral-300"
                        }`} />
                        <div>
                          <p className="text-sm font-medium">{m.label}</p>
                          <p className="text-xs text-neutral-400">{m.desc}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* UPI Input */}
                {payment.method === "upi" && (
                  <div className="mt-6">
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">UPI ID</label>
                    <input
                      value={payment.upiId || ""}
                      onChange={(e) => setPayment({ ...payment, upiId: e.target.value })}
                      placeholder="yourname@upi"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                    />
                  </div>
                )}

                {/* Card Inputs */}
                {payment.method === "card" && (
                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Card Number</label>
                      <input
                        value={payment.cardNumber || ""}
                        onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Name on Card</label>
                      <input
                        value={payment.cardName || ""}
                        onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                        placeholder="Priya Sharma"
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">Expiry</label>
                        <input
                          value={payment.cardExpiry || ""}
                          onChange={(e) => setPayment({ ...payment, cardExpiry: e.target.value })}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">CVV</label>
                        <input
                          value={payment.cardCvv || ""}
                          onChange={(e) => setPayment({ ...payment, cardCvv: e.target.value })}
                          placeholder="•••"
                          maxLength={3}
                          type="password"
                          className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-black transition"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* COD Note */}
                {payment.method === "cod" && (
                  <div className="mt-6 rounded-xl bg-neutral-50 p-4 text-sm text-neutral-500">
                    ✦ Cash on Delivery available for orders up to ₹10,000. A ₹49 handling fee applies.
                  </div>
                )}

                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => setStep(0)}
                    className="flex-1 rounded-full border border-neutral-200 py-4 text-sm transition hover:border-black"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!isPaymentValid}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-full py-4 text-white transition ${
                      isPaymentValid ? "bg-black hover:scale-[1.02]" : "cursor-not-allowed bg-neutral-300"
                    }`}
                  >
                    Review Order <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Review */}
            {step === 2 && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="mb-8 text-2xl font-light">Review Order</h2>

                {/* Shipping Summary */}
                <div className="mb-6 rounded-xl border border-neutral-100 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs uppercase tracking-widest text-neutral-400">Shipping To</p>
                    <button onClick={() => setStep(0)} className="text-xs underline text-neutral-400 hover:text-black transition">Edit</button>
                  </div>
                  <p className="text-sm font-medium">{shipping.firstName} {shipping.lastName}</p>
                  <p className="text-sm text-neutral-500">{shipping.address}, {shipping.city}, {shipping.state} — {shipping.pincode}</p>
                  <p className="text-sm text-neutral-500">{shipping.phone}</p>
                </div>

                {/* Payment Summary */}
                <div className="mb-6 rounded-xl border border-neutral-100 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs uppercase tracking-widest text-neutral-400">Payment</p>
                    <button onClick={() => setStep(1)} className="text-xs underline text-neutral-400 hover:text-black transition">Edit</button>
                  </div>
                  <p className="text-sm font-medium capitalize">
                    {payment.method === "upi" && `UPI — ${payment.upiId}`}
                    {payment.method === "card" && `Card ending in ${payment.cardNumber?.slice(-4)}`}
                    {payment.method === "cod" && "Cash on Delivery"}
                  </p>
                </div>

                {/* Items */}
                <div className="mb-6 rounded-xl border border-neutral-100 p-5">
                  <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Items ({totalItems})</p>
                  <div className="space-y-4">
                    {items.map(({ product, quantity, size }) => (
                      <div key={`${product.id}-${size}`} className="flex items-center gap-4">
                        <div
                          className="h-16 w-12 flex-shrink-0 rounded-lg"
                          style={{
                            backgroundColor: PLACEHOLDER_COLORS[parseInt(product.id) % PLACEHOLDER_COLORS.length],
                          }}
                        />
                        <div className="flex-grow">
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-xs text-neutral-400">Size: {size} · Qty: {quantity}</p>
                        </div>
                        <p className="text-sm font-semibold">₹{product.price * quantity}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 rounded-full border border-neutral-200 py-4 text-sm transition hover:border-black"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 rounded-full bg-black py-4 text-white transition hover:scale-[1.02]"
                  >
                    Place Order ✦
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Right — Order Summary */}
        <div className="rounded-2xl bg-neutral-50 p-6 h-fit sticky top-24">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-400">Order Summary</p>
          <div className="space-y-4">
            {items.map(({ product, quantity, size }) => (
              <div key={`${product.id}-${size}`} className="flex justify-between text-sm">
                <span className="text-neutral-600">
                  {product.name} <span className="text-neutral-400">×{quantity}</span>
                </span>
                <span className="font-medium">₹{product.price * quantity}</span>
              </div>
            ))}
          </div>
          <div className="my-4 border-t border-neutral-200" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-neutral-500">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            {payment.method === "cod" && (
              <div className="flex justify-between text-neutral-500">
                <span>COD Fee</span>
                <span>₹49</span>
              </div>
            )}
          </div>
          <div className="my-4 border-t border-neutral-200" />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>₹{totalPrice + (payment.method === "cod" ? 49 : 0)}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
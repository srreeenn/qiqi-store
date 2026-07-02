"use client";

import { useState, useCallback } from "react";
import { useCart } from "@/context/cart-context";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const ease: import("framer-motion").Easing = [0.22, 1, 0.36, 1];
const STEPS = ["Shipping", "Payment", "Review"];
const COD_FEE = 49;

const INDIAN_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu",
  "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const inputClass =
  "w-full rounded-xl border border-neutral-200 p-3 text-sm outline-none " +
  "transition-all duration-200 focus:border-black focus:ring-2 focus:ring-black/5 " +
  "placeholder:text-neutral-400";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", pincode: "",
  });
  const [payment, setPayment] = useState<{
    method: "upi" | "card" | "cod";
    upiId?: string;
    cardNumber?: string;
    cardName?: string;
    cardExpiry?: string;
    cardCvv?: string;
  }>({ method: "upi" });

  const sanitize = (value: string) => value.replace(/[<>"'`]/g, "").trim();

  const handlePayment = useCallback(async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    setError(null);

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.product.id,
            size: i.size,
            quantity: i.quantity,
          })),
          paymentMethod: payment.method,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Order creation failed");
      }

      const data = await res.json();

      if (!(window as any).Razorpay) {
        setError("Payment system is unavailable. Please refresh and try again.");
        setIsProcessing(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: Math.round(data.amount * 100),
        currency: "INR",
        name: "QiQi Store",
        description: "Order Purchase",
        order_id: data.orderId,

        // Payment is only trusted after server-side signature verification
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyData.verified) {
              clearCart();
              router.push("/order-confirmation");
            } else {
              setError(
                "We couldn't verify your payment. If money was deducted, it will be refunded automatically. Please contact support."
              );
              setIsProcessing(false);
            }
          } catch (err) {
            console.error("Verification request failed:", err);
            setError("Payment verification failed. Please contact support with your payment ID.");
            setIsProcessing(false);
          }
        },

        modal: {
          ondismiss: () => setIsProcessing(false),
        },
        prefill: {
          name: sanitize(`${shipping.firstName} ${shipping.lastName}`),
          email: sanitize(shipping.email),
          contact: sanitize(shipping.phone),
        },
      };

      const razor = new (window as any).Razorpay(options);
      razor.open();
    } catch (err) {
      console.error("Payment failed:", err);
      setError("Something went wrong starting your payment. Please try again.");
      setIsProcessing(false);
    }
  }, [items, payment.method, shipping, clearCart, router, isProcessing]);

  const handleCodOrder = useCallback(async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    setError(null);

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.product.id,
            size: i.size,
            quantity: i.quantity,
          })),
          paymentMethod: "cod",
        }),
      });

      if (!res.ok) throw new Error("Order placement failed");

      clearCart();
      router.push("/order-confirmation");
    } catch (err) {
      console.error("COD order failed:", err);
      setError("Couldn't place your order. Please try again.");
      setIsProcessing(false);
    }
  }, [items, clearCart, router, isProcessing]);

  const isShippingValid =
    shipping.firstName.trim().length >= 2 &&
    shipping.lastName.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email) &&
    /^\d{10}$/.test(shipping.phone) &&
    shipping.address.trim().length >= 5 &&
    shipping.city.trim().length >= 2 &&
    shipping.state !== "" &&
    /^\d{6}$/.test(shipping.pincode);

  const isPaymentValid =
    payment.method === "cod" ||
    (payment.method === "upi" && !!payment.upiId?.trim()) ||
    (payment.method === "card" &&
      !!payment.cardNumber?.trim() &&
      !!payment.cardName?.trim() &&
      !!payment.cardExpiry?.trim() &&
      !!payment.cardCvv?.trim());

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
        <p className="text-2xl font-light tracking-tight">Your cart is empty</p>
        <Link
          href="/collections"
          className="rounded-full bg-black px-8 py-3 text-xs uppercase tracking-widest text-white transition-all hover:bg-neutral-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const displayTotal = totalPrice + (payment.method === "cod" ? COD_FEE : 0);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">

      {/* Step indicator */}
      <div className="mb-12 flex items-center justify-center gap-3 sm:gap-4">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 sm:gap-3">
            <motion.div
              animate={{
                backgroundColor: i < step ? "#000000" : "#ffffff",
                borderColor: i <= step ? "#000000" : "#e5e5e5",
                scale: i === step ? 1.1 : 1,
              }}
              transition={{ duration: 0.3, ease }}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm"
            >
              {i < step ? (
                <Check className="h-4 w-4 text-white" />
              ) : (
                <span className={i === step ? "text-black" : "text-neutral-300"}>
                  {i + 1}
                </span>
              )}
            </motion.div>
            <span
              className={`text-xs uppercase tracking-widest transition-colors duration-300 sm:text-sm ${
                i === step ? "text-black" : "text-neutral-300"
              }`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && (
              <div className="hidden h-px w-8 bg-neutral-200 sm:block" />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">

            {/* Step 0 — Shipping */}
            {step === 0 && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-light tracking-tight">Shipping Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    autoComplete="given-name"
                    value={shipping.firstName}
                    onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                    placeholder="First Name"
                    className={inputClass}
                  />
                  <input
                    required
                    autoComplete="family-name"
                    value={shipping.lastName}
                    onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                    placeholder="Last Name"
                    className={inputClass}
                  />
                </div>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={shipping.email}
                  onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                  placeholder="Email"
                  className={inputClass}
                />
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  maxLength={10}
                  value={shipping.phone}
                  onChange={(e) =>
                    setShipping({ ...shipping, phone: e.target.value.replace(/\D/g, "") })
                  }
                  placeholder="Phone (10 digits)"
                  className={inputClass}
                />
                <input
                  required
                  autoComplete="street-address"
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                  placeholder="Address"
                  className={inputClass}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    autoComplete="address-level2"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    placeholder="City"
                    className={inputClass}
                  />
                  <input
                    required
                    type="text"
                    autoComplete="postal-code"
                    maxLength={6}
                    value={shipping.pincode}
                    onChange={(e) =>
                      setShipping({ ...shipping, pincode: e.target.value.replace(/\D/g, "") })
                    }
                    placeholder="Pincode (6 digits)"
                    className={inputClass}
                  />
                </div>
                <select
                  required
                  autoComplete="address-level1"
                  value={shipping.state}
                  onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(1)}
                  disabled={!isShippingValid}
                  className="w-full rounded-full bg-black py-4 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:bg-neutral-800 disabled:opacity-30 disabled:hover:bg-black"
                >
                  Continue to Payment
                </motion.button>
              </motion.div>
            )}

            {/* Step 1 — Payment */}
            {step === 1 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-light tracking-tight">Payment Method</h2>
                <div className="grid grid-cols-3 gap-2">
                  {(["upi", "card", "cod"] as const).map((m) => (
                    <motion.button
                      key={m}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setPayment({ ...payment, method: m })}
                      className={`rounded-xl border p-4 text-sm uppercase tracking-wide transition-all duration-200 ${
                        payment.method === m
                          ? "border-black bg-neutral-50 font-medium"
                          : "border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      {m.toUpperCase()}
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {payment.method === "upi" && (
                    <motion.input
                      key="upi"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      required
                      value={payment.upiId || ""}
                      onChange={(e) => setPayment({ ...payment, upiId: e.target.value })}
                      placeholder="Enter UPI ID (e.g., name@upi)"
                      className={inputClass}
                    />
                  )}
                  {payment.method === "card" && (
                    <motion.div
                      key="card"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2 overflow-hidden"
                    >
                      <input
                        required
                        autoComplete="cc-number"
                        value={payment.cardNumber || ""}
                        onChange={(e) =>
                          setPayment({ ...payment, cardNumber: e.target.value.replace(/\D/g, "") })
                        }
                        placeholder="Card Number"
                        maxLength={16}
                        className={inputClass}
                      />
                      <input
                        required
                        autoComplete="cc-name"
                        value={payment.cardName || ""}
                        onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                        placeholder="Name on Card"
                        className={inputClass}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          required
                          autoComplete="cc-exp"
                          value={payment.cardExpiry || ""}
                          onChange={(e) => setPayment({ ...payment, cardExpiry: e.target.value })}
                          placeholder="MM/YY"
                          maxLength={5}
                          className={inputClass}
                        />
                        <input
                          required
                          type="password"
                          autoComplete="cc-csc"
                          value={payment.cardCvv || ""}
                          onChange={(e) =>
                            setPayment({ ...payment, cardCvv: e.target.value.replace(/\D/g, "") })
                          }
                          placeholder="CVV"
                          maxLength={3}
                          className={inputClass}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(2)}
                  disabled={!isPaymentValid}
                  className="w-full rounded-full bg-black py-4 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:bg-neutral-800 disabled:opacity-30 disabled:hover:bg-black"
                >
                  Review Order
                </motion.button>
              </motion.div>
            )}

            {/* Step 2 — Review */}
            {step === 2 && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease }}
              >
                <h2 className="mb-8 text-2xl font-light tracking-tight">Review Order</h2>

                <div className="mb-6 space-y-3 rounded-2xl bg-neutral-50 p-6 text-sm">
                  <div className="flex justify-between text-neutral-500">
                    <span>Deliver to</span>
                    <span className="text-right text-black">
                      {shipping.firstName} {shipping.lastName}, {shipping.city}
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-500">
                    <span>Payment</span>
                    <span className="text-black">{payment.method.toUpperCase()}</span>
                  </div>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
                  >
                    {error}
                  </motion.p>
                )}

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={isProcessing}
                  onClick={payment.method === "cod" ? handleCodOrder : handlePayment}
                  className="w-full rounded-full bg-black py-4 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:bg-neutral-800 disabled:opacity-50"
                >
                  {isProcessing ? "Processing..." : "Place Order ✦"}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.1 }}
          className="h-fit rounded-2xl bg-neutral-50 p-6 lg:sticky lg:top-24"
        >
          <p className="mb-4 text-xs uppercase tracking-widest text-neutral-400">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
          <div className="space-y-2 text-sm text-neutral-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
            {payment.method === "cod" && (
              <div className="flex justify-between">
                <span>COD Fee</span>
                <span>₹{COD_FEE}</span>
              </div>
            )}
          </div>
          <div className="my-4 border-t border-neutral-200" />
          <p className="text-lg font-medium tracking-tight">
            Total: ₹{displayTotal.toLocaleString("en-IN")}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
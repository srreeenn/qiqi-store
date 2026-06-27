"use client";
import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const STEPS = ["Shipping", "Payment", "Review"];

const INDIAN_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu",
  "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({ firstName: "", lastName: "", email: "", phone: "", address: "", city: "", state: "", pincode: "" });
  const [payment, setPayment] = useState<{ method: "upi" | "card" | "cod"; upiId?: string; cardNumber?: string; cardName?: string; cardExpiry?: string; cardCvv?: string }>({ method: "upi" });

  const handlePayment = async () => {
    // 1. Calculate amount inside the function scope
    const amountToPay = totalPrice + (payment.method === "cod" ? 49 : 0);
    
    try {
      // 2. Fetch the order ID from your API
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amountToPay }),
      });
      const data = await res.json(); // Now 'data' is defined

      if (!(window as any).Razorpay) {
        alert("Razorpay SDK is not loaded!");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amountToPay * 100, // Uses the variable defined above
        currency: "INR",
        name: "QiQi Store",
        description: "Order Purchase",
        order_id: data.orderId, // Uses the data returned from API
        handler: function (response: any) {
          clearCart();
          router.push("/order-confirmation");
        },
        prefill: {
          name: `${shipping.firstName} ${shipping.lastName}`,
          email: shipping.email,
          contact: shipping.phone,
        },
      };

      const razor = new (window as any).Razorpay(options);
      razor.open();
    } catch (err) {
      console.error("Payment failed:", err);
      alert("Payment initiation failed.");
    }
  };

  const isShippingValid = 
    shipping.firstName.trim().length >= 2 &&
    shipping.lastName.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email) &&
    /^\d{10}$/.test(shipping.phone) &&
    shipping.address.trim().length >= 5 &&
    shipping.city.trim().length >= 2 &&
    shipping.state !== "" &&
    /^\d{6}$/.test(shipping.pincode);

  const isPaymentValid = payment.method === "cod" || (payment.method === "upi" && !!payment.upiId?.trim()) || (payment.method === "card" && !!payment.cardNumber?.trim() && !!payment.cardName?.trim() && !!payment.cardExpiry?.trim() && !!payment.cardCvv?.trim());

  if (items.length === 0) return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
      <p className="text-3xl font-light">Your cart is empty</p>
      <Link href="/collections" className="rounded-full bg-black px-8 py-3 text-white">Continue Shopping</Link>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12 flex items-center justify-center gap-4">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-4">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${i < step ? "bg-black text-white" : i === step ? "border-2 border-black" : "border"}`}>{i < step ? <Check className="h-4 w-4" /> : i + 1}</div>
            <span className={i === step ? "text-black" : "text-neutral-400"}>{s}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="shipping" className="space-y-4">
                <h2 className="text-2xl font-light">Shipping Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input required value={shipping.firstName} onChange={(e) => setShipping({...shipping, firstName: e.target.value})} placeholder="First Name" className="w-full border p-3 rounded-xl" />
                  <input required value={shipping.lastName} onChange={(e) => setShipping({...shipping, lastName: e.target.value})} placeholder="Last Name" className="w-full border p-3 rounded-xl" />
                </div>
                <input required type="email" value={shipping.email} onChange={(e) => setShipping({...shipping, email: e.target.value})} placeholder="Email" className="w-full border p-3 rounded-xl" />
                <input required type="tel" maxLength={10} value={shipping.phone} onChange={(e) => setShipping({...shipping, phone: e.target.value.replace(/\D/g, '')})} placeholder="Phone (10 digits)" className="w-full border p-3 rounded-xl" />
                <input required value={shipping.address} onChange={(e) => setShipping({...shipping, address: e.target.value})} placeholder="Address" className="w-full border p-3 rounded-xl" />
                <div className="grid grid-cols-2 gap-4">
                  <input required value={shipping.city} onChange={(e) => setShipping({...shipping, city: e.target.value})} placeholder="City" className="w-full border p-3 rounded-xl" />
                  <input required type="text" maxLength={6} value={shipping.pincode} onChange={(e) => setShipping({...shipping, pincode: e.target.value.replace(/\D/g, '')})} placeholder="Pincode (6 digits)" className="w-full border p-3 rounded-xl" />
                </div>
                <select required value={shipping.state} onChange={(e) => setShipping({...shipping, state: e.target.value})} className="w-full border p-3 rounded-xl">
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button onClick={() => setStep(1)} disabled={!isShippingValid} className="bg-black text-white w-full py-4 rounded-full disabled:opacity-50">Continue to Payment</button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="payment" className="space-y-4">
                <h2 className="text-2xl font-light">Payment Method</h2>
                <div className="grid grid-cols-3 gap-2">
                  {["upi", "card", "cod"].map((m) => (
                    <button key={m} onClick={() => setPayment({ ...payment, method: m as any })} className={`border p-4 rounded-xl ${payment.method === m ? "border-black bg-neutral-50" : ""}`}>{m.toUpperCase()}</button>
                  ))}
                </div>
                {payment.method === "upi" && (
                  <input required value={payment.upiId || ""} onChange={(e) => setPayment({...payment, upiId: e.target.value})} placeholder="Enter UPI ID (e.g., name@upi)" className="w-full border p-3 rounded-xl" />
                )}
                {payment.method === "card" && (
                  <div className="space-y-2">
                    <input required value={payment.cardNumber || ""} onChange={(e) => setPayment({...payment, cardNumber: e.target.value.replace(/\D/g, '')})} placeholder="Card Number" maxLength={16} className="w-full border p-3 rounded-xl" />
                    <input required value={payment.cardName || ""} onChange={(e) => setPayment({...payment, cardName: e.target.value})} placeholder="Name on Card" className="w-full border p-3 rounded-xl" />
                    <div className="grid grid-cols-2 gap-4">
                      <input required value={payment.cardExpiry || ""} onChange={(e) => setPayment({...payment, cardExpiry: e.target.value})} placeholder="MM/YY" maxLength={5} className="w-full border p-3 rounded-xl" />
                      <input required value={payment.cardCvv || ""} onChange={(e) => setPayment({...payment, cardCvv: e.target.value.replace(/\D/g, '')})} placeholder="CVV" maxLength={3} className="w-full border p-3 rounded-xl" />
                    </div>
                  </div>
                )}
                <button onClick={() => setStep(2)} disabled={!isPaymentValid} className="bg-black text-white w-full py-4 rounded-full disabled:opacity-50">Review Order</button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="review">
                <h2 className="text-2xl font-light mb-8">Review Order</h2>
                <button onClick={() => payment.method === "cod" ? (clearCart(), router.push("/order-confirmation")) : handlePayment()} className="w-full bg-black text-white py-4 rounded-full">Place Order ✦</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="bg-neutral-50 p-6 rounded-2xl h-fit">
          <p className="text-lg font-medium">Total: ₹{totalPrice + (payment.method === "cod" ? 49 : 0)}</p>
        </div>
      </div>
    </div>
  );
}
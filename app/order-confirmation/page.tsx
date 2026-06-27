"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Package, Truck, Home } from "lucide-react";
import { useState, useEffect } from "react";

export default function OrderConfirmationPage() {
  const [orderId, setOrderId] = useState<string>("");

  useEffect(() => {
    // Generate the ID only on the client side
    setOrderId("QQ" + Math.floor(100000 + Math.random() * 900000));
  }, []);
  
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CheckCircle className="mx-auto h-20 w-20 text-green-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <h1 className="mt-8 text-4xl font-light">Order Placed!</h1>
        <p className="mt-3 text-neutral-500">
          Thank you for shopping with QiQi. Your order has been confirmed.
        </p>
        <div className="mt-4 inline-block rounded-full bg-neutral-100 px-6 py-2 text-sm font-medium tracking-widest">
          Order ID: {orderId}
        </div>
      </motion.div>

      {/* Order Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-16 rounded-2xl border border-neutral-100 p-8"
      >
        <p className="mb-8 text-xs uppercase tracking-[0.3em] text-neutral-400">
          What happens next
        </p>
        <div className="flex items-start justify-between gap-4">
          {[
            { icon: CheckCircle, label: "Order Confirmed", desc: "Right now", done: true },
            { icon: Package, label: "Being Packed", desc: "1–2 days", done: false },
            { icon: Truck, label: "Shipped", desc: "3–5 days", done: false },
            { icon: Home, label: "Delivered", desc: "5–7 days", done: false },
          ].map((s, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2 text-center">
              <div className={`rounded-full p-3 ${s.done ? "bg-green-100" : "bg-neutral-100"}`}>
                <s.icon className={`h-5 w-5 ${s.done ? "text-green-600" : "text-neutral-400"}`} />
              </div>
              <p className={`text-xs font-medium ${s.done ? "text-black" : "text-neutral-400"}`}>
                {s.label}
              </p>
              <p className="text-xs text-neutral-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center"
      >
        <Link
          href="/collections"
          className="rounded-full bg-black px-8 py-3 text-white transition hover:scale-105"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="rounded-full border border-neutral-200 px-8 py-3 transition hover:border-black"
        >
          Back to Home
        </Link>
      </motion.div>

      <p className="mt-12 text-xs text-neutral-400">
        A confirmation email will be sent to your email address.
      </p>
    </div>
  );
}
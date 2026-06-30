import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { products } from "@/data/products";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

const COD_FEE = 49;

interface OrderItem {
  productId: string;
  size: string;
  quantity: number;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, paymentMethod } = body as {
      items: OrderItem[];
      paymentMethod: "upi" | "card" | "cod";
    };

    // Reject empty or malformed cart payloads
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items provided" }, { status: 400 });
    }

    // Recalculate the total server-side from trusted product data —
    // the client's claimed price is never used.
    let amount = 0;

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        return NextResponse.json(
          { error: `Invalid product: ${item.productId}` },
          { status: 400 }
        );
      }

      // Guard against negative/zero/absurd quantities
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 20) {
        return NextResponse.json(
          { error: "Invalid quantity" },
          { status: 400 }
        );
      }

      amount += product.price * quantity;
    }

    // COD fee is also recalculated server-side, never trusted from client
    if (paymentMethod === "cod") {
      amount += COD_FEE;
    }

    if (amount <= 0) {
      return NextResponse.json({ error: "Invalid order amount" }, { status: 400 });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // paise, integer-safe
      currency: "INR",
      receipt: "receipt_" + Math.random().toString(36).substring(7),
    });

    // Return the trusted amount back to the client for display confirmation —
    // client never gets to decide this value
    return NextResponse.json({ orderId: order.id, amount });
  } catch (error) {
    console.error("Razorpay API Error:", error);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}
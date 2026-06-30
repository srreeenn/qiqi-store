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

      // ↓ This is the critical change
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
            // Only NOW do we trust the payment actually happened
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
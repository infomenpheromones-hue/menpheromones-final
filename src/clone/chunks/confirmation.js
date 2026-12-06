(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  34210,
  (e) => {
    "use strict";
    var s = e.i(43476),
      t = e.i(46932),
      a = e.i(18566),
      i = e.i(71645),
      l = e.i(28598),
      r = e.i(6262),
      CART = e.i(56625),
      CO = e.i(900001);
    function n() {
      let e = (0, a.useRouter)(),
        { clearCart: CLR } = (0, CART.useCart)(),
        ST = CO.useOrderStatus(CLR),
        FAIL = ST.status === "failed" || ST.status === "pending";
      return (
        (0, i.useEffect)(() => {
          Date.now();
        }, []),
        (0, s.jsxs)("div", {
          className: "min-h-screen bg-charcoal",
          children: [
            (0, s.jsx)(l.default, {}),
            (0, s.jsx)("div", {
              className: "pt-24 pb-20 px-4 sm:px-6 lg:px-8",
              children: (0, s.jsxs)("div", {
                className: "max-w-3xl mx-auto text-center",
                children: [
                  (0, s.jsxs)(t.motion.div, {
                    initial: { opacity: 0, scale: 0.8 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.6 },
                    className: "mb-8",
                    children: [
                      (0, s.jsx)(t.motion.div, {
                        className:
                          "w-24 h-24 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-6",
                        initial: { scale: 0, rotate: -180 },
                        animate: { scale: 1, rotate: 0 },
                        transition: {
                          type: "spring",
                          stiffness: 200,
                          damping: 20,
                        },
                        children: (0, s.jsx)("svg", {
                          className: "w-12 h-12 text-charcoal",
                          fill: "none",
                          stroke: "currentColor",
                          viewBox: "0 0 24 24",
                          children: (0, s.jsx)("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 3,
                            d: "M5 13l4 4L19 7",
                          }),
                        }),
                      }),
                      (0, s.jsx)("h1", {
                        className:
                          "text-4xl md:text-5xl font-serif font-bold shiny-gold-text mb-4 uppercase",
                        children:
                          ST.status === "loading"
                            ? "Confirming Order..."
                            : ST.status === "failed"
                              ? "Payment Failed"
                              : ST.status === "pending"
                                ? "Payment Pending"
                                : "Order Confirmed!",
                      }),
                      (0, s.jsx)("p", {
                        className: "text-xl text-white/80 mb-2",
                        children:
                          ST.status === "failed"
                            ? "Your payment was not completed. No money was taken — please try again."
                            : ST.status === "pending"
                              ? "We are waiting for the bank to confirm your payment. Please check back in a few minutes."
                              : "Thank you for your purchase",
                      }),
                      (0, s.jsxs)("p", {
                        className: "text-gray-400",
                        children: [
                          "Order Number: ",
                          (0, s.jsxs)("span", {
                            className: "text-[#FFD700] font-bold",
                            children: ST.orderId ? [ST.orderId] : ["ORD-", Date.now()],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsxs)(t.motion.div, {
                    className:
                      "bg-charcoal/50 border border-[#FFD700]/30 rounded-lg p-8 mb-8 text-left",
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.6, delay: 0.2 },
                    children: [
                      (0, s.jsx)("h2", {
                        className:
                          "text-2xl font-serif font-bold shiny-gold-text mb-4 uppercase",
                        children: "What's Next?",
                      }),
                      (0, s.jsxs)("ul", {
                        className: "space-y-3 text-gray-300",
                        children: [
                          (0, s.jsxs)("li", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, s.jsx)("span", {
                                className: "text-[#FFD700] text-xl mt-1",
                                children: "✓",
                              }),
                              (0, s.jsx)("span", {
                                children:
                                  "You will receive an order confirmation email shortly",
                              }),
                            ],
                          }),
                          (0, s.jsxs)("li", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, s.jsx)("span", {
                                className: "text-[#FFD700] text-xl mt-1",
                                children: "✓",
                              }),
                              (0, s.jsx)("span", {
                                children:
                                  "Your order will be processed within 1-2 business days",
                              }),
                            ],
                          }),
                          (0, s.jsxs)("li", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, s.jsx)("span", {
                                className: "text-[#FFD700] text-xl mt-1",
                                children: "✓",
                              }),
                              (0, s.jsx)("span", {
                                children:
                                  "You will receive shipping updates via email",
                              }),
                            ],
                          }),
                          (0, s.jsxs)("li", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, s.jsx)("span", {
                                className: "text-[#FFD700] text-xl mt-1",
                                children: "✓",
                              }),
                              (0, s.jsx)("span", {
                                children:
                                  "Expected delivery: 5-7 business days",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsxs)(t.motion.div, {
                    className: "flex flex-col sm:flex-row gap-4 justify-center",
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.6, delay: 0.4 },
                    children: [
                      (0, s.jsx)("button", {
                        onClick: () => e.push(FAIL ? "/checkout" : "/"),
                        className:
                          "px-8 py-4 bg-[#FFD700] text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 hover:shadow-2xl hover:shadow-[#FFD700]/50 transition-all duration-300",
                        children: FAIL ? "Try Again" : "Continue Shopping",
                      }),
                      (0, s.jsx)("button", {
                        onClick: () => e.push("/orders"),
                        className:
                          "px-8 py-4 border-2 border-[#FFD700] text-[#FFD700] font-bold uppercase tracking-wider rounded-sm hover:bg-[#FFD700] hover:text-charcoal transition-all duration-300",
                        children: "View Orders",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, s.jsx)(r.default, {}),
          ],
        })
      );
    }
    e.s(["default", () => n]);
  },
]);

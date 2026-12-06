(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  37142,
  (e) => {
    "use strict";
    var t = e.i(43476),
      s = e.i(71645),
      a = e.i(46932),
      i = e.i(18566),
      r = e.i(56625),
      l = e.i(28598),
      o = e.i(6262),
      CO = e.i(900001);
    function n() {
      let e = (0, i.useRouter)(),
        { items: n, getTotalPrice: d, clearCart: c } = (0, r.useCart)(),
        [x, m] = (0, s.useState)(!1),
        [ERR, setERR] = (0, s.useState)(""),
        SITE = globalThis.__SITE__,
        [u, h] = (0, s.useState)({
          email: "",
          firstName: "",
          lastName: "",
          phone: "",
          address: "",
          city: "",
          state: "",
          zipCode: "",
          country: "India",
          paymentMethod: "cod",
        }),
        p = d(),
        SHIP = n.length ? SITE.shipping : 0,
        b = SITE.taxRate * p,
        f = p + SHIP + b,
        j = (e) => {
          let { name: t, value: s } = e.target;
          h((e) => ({ ...e, [t]: s }));
        },
        y = async (t) => {
          t.preventDefault();
          setERR("");
          m(!0);
          try {
            await CO.placeOrder({ form: u, items: n, clearCart: c, router: e });
          } catch (err) {
            setERR(err && err.message ? err.message : "Something went wrong. Please try again.");
            m(!1);
          }
        };
      return 0 === n.length
        ? (0, t.jsxs)("div", {
            className: "min-h-screen bg-charcoal",
            children: [
              (0, t.jsx)(l.default, {}),
              (0, t.jsx)("div", {
                className: "flex items-center justify-center min-h-[80vh]",
                children: (0, t.jsxs)("div", {
                  className: "text-center",
                  children: [
                    (0, t.jsx)("h1", {
                      className:
                        "text-4xl font-serif font-bold shiny-gold-text mb-4 uppercase",
                      children: "Your Cart is Empty",
                    }),
                    (0, t.jsx)("button", {
                      onClick: () => e.push("/"),
                      className:
                        "px-8 py-4 bg-[#FFD700] text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 transition-all",
                      children: "Continue Shopping",
                    }),
                  ],
                }),
              }),
              (0, t.jsx)(o.default, {}),
            ],
          })
        : (0, t.jsxs)("div", {
            className: "min-h-screen bg-charcoal",
            children: [
              (0, t.jsx)(l.default, {}),
              (0, t.jsx)("div", {
                className: "pt-24 pb-20 px-4 sm:px-6 lg:px-8",
                children: (0, t.jsxs)("div", {
                  className: "max-w-7xl mx-auto",
                  children: [
                    (0, t.jsx)(a.motion.h1, {
                      className:
                        "text-4xl md:text-5xl font-serif font-bold shiny-gold-text mb-12 text-center uppercase",
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.6 },
                      children: "Checkout",
                    }),
                    (0, t.jsxs)("div", {
                      className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                      children: [
                        (0, t.jsx)("div", {
                          className: "lg:col-span-2",
                          children: (0, t.jsxs)("form", {
                            onSubmit: y,
                            className: "space-y-8",
                            children: [
                              (0, t.jsxs)(a.motion.div, {
                                className:
                                  "bg-charcoal/50 border border-[#FFD700]/30 rounded-lg p-6",
                                initial: { opacity: 0, x: -20 },
                                animate: { opacity: 1, x: 0 },
                                transition: { duration: 0.6 },
                                children: [
                                  (0, t.jsx)("h2", {
                                    className:
                                      "text-2xl font-serif font-bold shiny-gold-text mb-6 uppercase",
                                    children: "Contact Information",
                                  }),
                                  (0, t.jsxs)("div", {
                                    className:
                                      "grid grid-cols-1 md:grid-cols-2 gap-4",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "Email Address *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "email",
                                            name: "email",
                                            value: u.email,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                            placeholder: "your@email.com",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "Phone Number *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "tel",
                                            name: "phone",
                                            value: u.phone,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                            placeholder: "+91 98765 43210",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, t.jsxs)(a.motion.div, {
                                className:
                                  "bg-charcoal/50 border border-[#FFD700]/30 rounded-lg p-6",
                                initial: { opacity: 0, x: -20 },
                                animate: { opacity: 1, x: 0 },
                                transition: { duration: 0.6, delay: 0.1 },
                                children: [
                                  (0, t.jsx)("h2", {
                                    className:
                                      "text-2xl font-serif font-bold shiny-gold-text mb-6 uppercase",
                                    children: "Shipping Address",
                                  }),
                                  (0, t.jsxs)("div", {
                                    className:
                                      "grid grid-cols-1 md:grid-cols-2 gap-4",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "First Name *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "text",
                                            name: "firstName",
                                            value: u.firstName,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "Last Name *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "text",
                                            name: "lastName",
                                            value: u.lastName,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "Address *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "text",
                                            name: "address",
                                            value: u.address,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                            placeholder: "123 Main Street",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "City *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "text",
                                            name: "city",
                                            value: u.city,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "State *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "text",
                                            name: "state",
                                            value: u.state,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "ZIP Code *",
                                          }),
                                          (0, t.jsx)("input", {
                                            type: "text",
                                            name: "zipCode",
                                            value: u.zipCode,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsxs)("div", {
                                        children: [
                                          (0, t.jsx)("label", {
                                            className:
                                              "block text-white/90 mb-2 text-sm font-medium",
                                            children: "Country *",
                                          }),
                                          (0, t.jsxs)("select", {
                                            name: "country",
                                            value: u.country,
                                            onChange: j,
                                            required: !0,
                                            className:
                                              "w-full px-4 py-3 bg-charcoal border border-[#FFD700]/30 text-white rounded-sm focus:outline-none focus:border-[#FFD700] transition-colors",
                                            children: [
                                              (0, t.jsx)("option", {
                                                value: "India",
                                                children: "India",
                                              }),
                                              (0, t.jsx)("option", {
                                                value: "United States",
                                                children: "United States",
                                              }),
                                              (0, t.jsx)("option", {
                                                value: "Canada",
                                                children: "Canada",
                                              }),
                                              (0, t.jsx)("option", {
                                                value: "United Kingdom",
                                                children: "United Kingdom",
                                              }),
                                              (0, t.jsx)("option", {
                                                value: "Australia",
                                                children: "Australia",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, t.jsxs)(a.motion.div, {
                                className:
                                  "bg-charcoal/50 border border-[#FFD700]/30 rounded-lg p-6",
                                initial: { opacity: 0, x: -20 },
                                animate: { opacity: 1, x: 0 },
                                transition: { duration: 0.6, delay: 0.2 },
                                children: [
                                  (0, t.jsx)("h2", {
                                    className:
                                      "text-2xl font-serif font-bold shiny-gold-text mb-6 uppercase",
                                    children: "Payment Information",
                                  }),
                                  (0, t.jsx)(CO.PaymentOptions, {
                                    value: u.paymentMethod,
                                    onChange: (v) => h((e) => ({ ...e, paymentMethod: v })),
                                  }),
                                ],
                              }),
                              (0, t.jsx)(a.motion.button, {
                                type: "submit",
                                disabled: x,
                                className:
                                  "w-full px-8 py-4 bg-[#FFD700] text-charcoal font-bold text-lg uppercase tracking-wider rounded-sm hover:scale-105 hover:shadow-2xl hover:shadow-[#FFD700]/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 },
                                transition: { duration: 0.6, delay: 0.3 },
                                children: x
                                  ? "Processing..."
                                  : `Complete Order - ${SITE.currency}${f.toFixed(2)}`,
                              }),
                              ERR &&
                                (0, t.jsx)("p", {
                                  className: "text-center text-sm",
                                  style: { color: "#ff6b6b" },
                                  role: "alert",
                                  children: ERR,
                                }),
                            ],
                          }),
                        }),
                        (0, t.jsx)("div", {
                          className: "lg:col-span-1",
                          children: (0, t.jsxs)(a.motion.div, {
                            className:
                              "bg-charcoal/50 border border-[#FFD700]/30 rounded-lg p-6 sticky top-24",
                            initial: { opacity: 0, x: 20 },
                            animate: { opacity: 1, x: 0 },
                            transition: { duration: 0.6 },
                            children: [
                              (0, t.jsx)("h2", {
                                className:
                                  "text-2xl font-serif font-bold shiny-gold-text mb-6 uppercase",
                                children: "Order Summary",
                              }),
                              (0, t.jsx)("div", {
                                className: "space-y-4 mb-6",
                                children: n.map((e) =>
                                  (0, t.jsxs)(
                                    "div",
                                    {
                                      className: "flex gap-4",
                                      children: [
                                        (0, t.jsx)("img", {
                                          src: e.image,
                                          alt: e.title,
                                          className:
                                            "w-16 h-16 object-cover rounded",
                                        }),
                                        (0, t.jsxs)("div", {
                                          className: "flex-1",
                                          children: [
                                            (0, t.jsx)("h3", {
                                              className:
                                                "text-[#FFD700] font-bold text-sm mb-1",
                                              children: e.title,
                                            }),
                                            (0, t.jsxs)("p", {
                                              className:
                                                "text-gray-400 text-xs",
                                              children: ["Qty: ", e.quantity],
                                            }),
                                            (0, t.jsxs)("p", {
                                              className:
                                                "text-white font-semibold text-sm",
                                              children: [
                                                SITE.currency,
                                                (e.price * e.quantity).toFixed(
                                                  2,
                                                ),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    e.id,
                                  ),
                                ),
                              }),
                              (0, t.jsxs)("div", {
                                className:
                                  "border-t border-[#FFD700]/30 pt-4 space-y-3",
                                children: [
                                  (0, t.jsxs)("div", {
                                    className:
                                      "flex justify-between text-white",
                                    children: [
                                      (0, t.jsx)("span", {
                                        children: "Subtotal",
                                      }),
                                      (0, t.jsxs)("span", {
                                        children: [SITE.currency, p.toFixed(2)],
                                      }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className:
                                      "flex justify-between text-white",
                                    children: [
                                      (0, t.jsx)("span", {
                                        children: "Shipping",
                                      }),
                                      (0, t.jsxs)("span", {
                                        children: [SITE.currency, SHIP.toFixed(2)],
                                      }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className:
                                      "flex justify-between text-white",
                                    children: [
                                      (0, t.jsx)("span", { children: "Tax" }),
                                      (0, t.jsxs)("span", {
                                        children: [SITE.currency, b.toFixed(2)],
                                      }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className:
                                      "flex justify-between text-xl font-bold shiny-gold-text pt-3 border-t border-[#FFD700]/30",
                                    children: [
                                      (0, t.jsx)("span", { children: "Total" }),
                                      (0, t.jsxs)("span", {
                                        children: [SITE.currency, f.toFixed(2)],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.jsx)(o.default, {}),
            ],
          });
    }
    e.s(["default", () => n]);
  },
]);

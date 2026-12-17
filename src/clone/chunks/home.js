(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  31713,
  (e) => {
    "use strict";
    var t = e.i(43476),
      a = e.i(46932);
    let i = (e) => {
        let t = document.getElementById(e);
        t && t.scrollIntoView({ behavior: "smooth", block: "start" });
      },
      n = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1, delayChildren: 0.3 },
        },
      },
      s = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
    function o() {
      return (0, t.jsxs)("section", {
        className:
          "relative min-h-screen flex items-center justify-center overflow-hidden",
        children: [
          (0, t.jsx)(a.motion.div, {
            className: "absolute inset-0 z-0",
            initial: { scale: 1.1 },
            animate: { scale: 1 },
            transition: { duration: 1.5, ease: [0.4, 0, 0.2, 1] },
            children: (0, t.jsxs)("div", {
              className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
              style: {
                backgroundImage: `url("${globalThis.__SITE__.img("hero", "/man.jpeg")}")`,
              },
              children: [
                (0, t.jsx)("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-b from-charcoal/30 via-charcoal/20 to-charcoal/40",
                }),
                (0, t.jsx)("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-r from-charcoal/20 via-transparent to-charcoal/20",
                }),
                (0, t.jsx)("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-b from-[#FFD700]/15 via-[#FFD700]/10 to-[#FFD700]/20",
                }),
                (0, t.jsx)("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-transparent to-yellow-400/10",
                }),
              ],
            }),
          }),
          (0, t.jsxs)(a.motion.div, {
            className:
              "relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-screen",
            variants: n,
            initial: "hidden",
            animate: "visible",
            children: [
              (0, t.jsxs)(a.motion.div, {
                className: "text-center mb-16 w-full relative",
                variants: n,
                children: [
                  (0, t.jsx)(a.motion.div, {
                    className:
                      "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#FFD700]/40 to-transparent",
                    initial: { scaleX: 0, opacity: 0 },
                    animate: { scaleX: 1, opacity: 1 },
                    transition: {
                      duration: 1.2,
                      delay: 1,
                      ease: [0.4, 0, 0.2, 1],
                    },
                  }),
                  (0, t.jsx)(a.motion.div, {
                    className:
                      "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light mb-4 tracking-[0.2em] relative text-white/95",
                    children: "SCIENCE OF"
                      .split("")
                      .map((e, i) =>
                        (0, t.jsxs)(
                          a.motion.span,
                          {
                            className: "inline-block relative",
                            initial: { opacity: 0, y: 30, rotateX: -90 },
                            animate: { opacity: 1, y: 0, rotateX: 0 },
                            transition: {
                              duration: 0.8,
                              delay: 0.3 + 0.08 * i,
                              ease: [0.4, 0, 0.2, 1],
                            },
                            children: [
                              (0, t.jsx)("span", {
                                className: "relative z-10",
                                children: " " === e ? " " : e,
                              }),
                              (0, t.jsx)(a.motion.span, {
                                className:
                                  "absolute inset-0 text-[#FFD700] blur-xl opacity-0 z-0",
                                animate: { opacity: [0, 0.5, 0] },
                                transition: {
                                  duration: 2,
                                  repeat: 1 / 0,
                                  delay: 0.15 * i,
                                  ease: "easeInOut",
                                },
                                children: " " === e ? " " : e,
                              }),
                              (0, t.jsx)(a.motion.span, {
                                className:
                                  "absolute inset-0 z-20 pointer-events-none",
                                style: {
                                  background:
                                    "linear-gradient(135deg, transparent 0%, rgba(255,215,0,0.5) 50%, transparent 100%)",
                                  backgroundSize: "200% auto",
                                  WebkitBackgroundClip: "text",
                                  WebkitTextFillColor: "transparent",
                                  backgroundClip: "text",
                                },
                                animate: {
                                  backgroundPosition: [
                                    "0% 50%",
                                    "100% 50%",
                                    "0% 50%",
                                  ],
                                },
                                transition: {
                                  duration: 3,
                                  repeat: 1 / 0,
                                  ease: "linear",
                                  delay: 0.1 * i,
                                },
                                children: " " === e ? " " : e,
                              }),
                            ],
                          },
                          i,
                        ),
                      ),
                  }),
                  (0, t.jsx)(a.motion.div, {
                    className: "absolute inset-0 pointer-events-none",
                    animate: {
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    },
                    transition: { duration: 5, repeat: 1 / 0, ease: "linear" },
                    style: {
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.1) 50%, transparent 100%)",
                      backgroundSize: "200% 100%",
                    },
                  }),
                  (0, t.jsxs)(a.motion.h1, {
                    className:
                      "text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold tracking-[0.15em] leading-[1.1] relative text-white",
                    style: {
                      textShadow:
                        "0 0 40px rgba(212,175,55,0.3), 0 0 80px rgba(212,175,55,0.2)",
                    },
                    children: [
                      (0, t.jsx)("span", {
                        className: "relative inline-block",
                        children: "ATTRACTION"
                          .split("")
                          .map((e, i) =>
                            (0, t.jsxs)(
                              a.motion.span,
                              {
                                className: "inline-block relative",
                                initial: {
                                  opacity: 0,
                                  y: 60,
                                  scale: 0.8,
                                  rotateY: -90,
                                },
                                animate: {
                                  opacity: 1,
                                  y: 0,
                                  scale: 1,
                                  rotateY: 0,
                                },
                                transition: {
                                  duration: 1,
                                  delay: 0.6 + 0.1 * i,
                                  ease: [0.34, 1.56, 0.64, 1],
                                },
                                whileHover: {
                                  scale: 1.1,
                                  y: -5,
                                  transition: { duration: 0.3 },
                                },
                                children: [
                                  (0, t.jsx)("span", {
                                    className: "relative z-10",
                                    children: e,
                                  }),
                                  (0, t.jsx)(a.motion.span, {
                                    className:
                                      "absolute inset-0 text-[#FFD700] blur-3xl opacity-60 z-0",
                                    animate: {
                                      opacity: [0.4, 0.8, 0.4],
                                      scale: [1, 1.2, 1],
                                    },
                                    transition: {
                                      duration: 2.5,
                                      repeat: 1 / 0,
                                      delay: 0.12 * i,
                                      ease: "easeInOut",
                                    },
                                    children: e,
                                  }),
                                  (0, t.jsx)(a.motion.span, {
                                    className:
                                      "absolute inset-0 text-[#FFED4E] blur-2xl opacity-50 z-0",
                                    animate: { opacity: [0.3, 0.6, 0.3] },
                                    transition: {
                                      duration: 3,
                                      repeat: 1 / 0,
                                      delay: 0.15 * i,
                                      ease: "easeInOut",
                                    },
                                    children: e,
                                  }),
                                  (0, t.jsx)(a.motion.span, {
                                    className:
                                      "absolute inset-0 z-20 pointer-events-none",
                                    style: {
                                      background:
                                        "linear-gradient(135deg, transparent 0%, rgba(255,215,0,0.6) 50%, transparent 100%)",
                                      backgroundSize: "200% auto",
                                      WebkitBackgroundClip: "text",
                                      WebkitTextFillColor: "transparent",
                                      backgroundClip: "text",
                                    },
                                    animate: {
                                      backgroundPosition: [
                                        "0% 50%",
                                        "100% 50%",
                                        "0% 50%",
                                      ],
                                    },
                                    transition: {
                                      duration: 3,
                                      repeat: 1 / 0,
                                      ease: "linear",
                                      delay: 0.1 * i,
                                    },
                                    children: e,
                                  }),
                                ],
                              },
                              i,
                            ),
                          ),
                      }),
                      (0, t.jsx)(a.motion.div, {
                        className:
                          "absolute -bottom-4 left-1/2 h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent",
                        initial: { width: 0, x: "-50%" },
                        animate: { width: "60%", x: "-50%" },
                        transition: {
                          duration: 1.5,
                          delay: 1.8,
                          ease: [0.4, 0, 0.2, 1],
                        },
                      }),
                      (0, t.jsx)(a.motion.div, {
                        className:
                          "absolute -left-8 -top-4 w-2 h-2 border-t-2 border-l-2 border-[#FFD700]/50",
                        initial: { opacity: 0, scale: 0 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.8, delay: 2 },
                      }),
                      (0, t.jsx)(a.motion.div, {
                        className:
                          "absolute -right-8 -top-4 w-2 h-2 border-t-2 border-r-2 border-[#FFD700]/50",
                        initial: { opacity: 0, scale: 0 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.8, delay: 2.2 },
                      }),
                      (0, t.jsx)(a.motion.div, {
                        className:
                          "absolute -left-8 -bottom-4 w-2 h-2 border-b-2 border-l-2 border-[#FFD700]/50",
                        initial: { opacity: 0, scale: 0 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.8, delay: 2.4 },
                      }),
                      (0, t.jsx)(a.motion.div, {
                        className:
                          "absolute -right-8 -bottom-4 w-2 h-2 border-b-2 border-r-2 border-[#FFD700]/50",
                        initial: { opacity: 0, scale: 0 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.8, delay: 2.6 },
                      }),
                    ],
                  }),
                  [...Array(8)].map((e, i) =>
                    (0, t.jsx)(
                      a.motion.div,
                      {
                        className: "absolute w-1 h-1 bg-gold rounded-full",
                        style: {
                          left: `${20 + 10 * i}%`,
                          top: `${30 + (i % 3) * 20}%`,
                        },
                        animate: {
                          y: [0, -30, 0],
                          opacity: [0, 0.6, 0],
                          scale: [0, 1, 0],
                        },
                        transition: {
                          duration: 3 + 0.5 * i,
                          repeat: 1 / 0,
                          delay: 0.3 * i,
                          ease: "easeInOut",
                        },
                      },
                      i,
                    ),
                  ),
                ],
              }),
              (0, t.jsxs)(a.motion.div, {
                className:
                  "flex flex-col sm:flex-row gap-6 justify-center items-center mt-8",
                variants: s,
                transition: {
                  duration: 0.8,
                  ease: [0.4, 0, 0.2, 1],
                  delay: 0.8,
                },
                children: [
                  (0, t.jsxs)(a.motion.button, {
                    onClick: () => i("products"),
                    className:
                      "group relative px-12 py-5 bg-gold text-charcoal font-bold text-base uppercase tracking-[0.2em] rounded-sm overflow-hidden",
                    whileHover: {
                      scale: 1.05,
                      boxShadow: "0 20px 60px rgba(212, 175, 55, 0.5)",
                    },
                    whileTap: { scale: 0.98 },
                    transition: { duration: 0.3 },
                    children: [
                      (0, t.jsxs)("span", {
                        className: "relative z-10 flex items-center gap-3",
                        children: [
                          "Shop the Product",
                          (0, t.jsx)(a.motion.svg, {
                            className: "w-5 h-5",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            initial: { x: 0 },
                            whileHover: { x: 5 },
                            transition: { duration: 0.3 },
                            children: (0, t.jsx)("path", {
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              strokeWidth: 2,
                              d: "M17 8l4 4m0 0l-4 4m4-4H3",
                            }),
                          }),
                        ],
                      }),
                      (0, t.jsx)(a.motion.div, {
                        className:
                          "absolute inset-0 bg-gradient-to-r from-gold via-yellow-300 to-gold",
                        initial: { x: "-100%" },
                        whileHover: { x: "100%" },
                        transition: { duration: 0.6 },
                      }),
                    ],
                  }),
                  (0, t.jsx)(a.motion.button, {
                    onClick: () => i("science"),
                    className:
                      "group px-12 py-5 border-2 border-[#FFD700]/60 text-[#FFD700] font-bold text-base uppercase tracking-[0.2em] rounded-sm backdrop-blur-md bg-charcoal/30 hover:bg-[#FFD700]/10 transition-all duration-300 relative overflow-hidden",
                    whileHover: {
                      scale: 1.05,
                      borderColor: "rgba(212, 175, 55, 1)",
                      boxShadow: "0 10px 40px rgba(212, 175, 55, 0.3)",
                    },
                    whileTap: { scale: 0.98 },
                    transition: { duration: 0.3 },
                    children: (0, t.jsxs)("span", {
                      className: "relative z-10 flex items-center gap-3",
                      children: [
                        "Explore Science",
                        (0, t.jsx)(a.motion.svg, {
                          className: "w-5 h-5",
                          fill: "none",
                          stroke: "currentColor",
                          viewBox: "0 0 24 24",
                          initial: { rotate: 0 },
                          whileHover: { rotate: 45 },
                          transition: { duration: 0.3 },
                          children: (0, t.jsx)("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 2,
                            d: "M12 6v6m0 0v6m0-6h6m-6 0H6",
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    var r = e.i(71645);
    function l(e = {}) {
      let {
          threshold: t = 0.1,
          rootMargin: a = "0px",
          triggerOnce: i = !0,
        } = e,
        [n, s] = (0, r.useState)(!1),
        [o, c] = (0, r.useState)(!1),
        d = (0, r.useRef)(null);
      return (
        (0, r.useEffect)(() => {
          let e = d.current;
          if (!e) return;
          let i = new IntersectionObserver(
            ([e]) => {
              let t = e.isIntersecting;
              (s(t), t && !o && c(!0));
            },
            { threshold: t, rootMargin: a },
          );
          return (
            i.observe(e),
            () => {
              i.disconnect();
            }
          );
        }, [t, a, o]),
        { elementRef: d, isIntersecting: n, hasIntersected: o }
      );
    }
    let c = [
        {
          icon: "🧲",
          title: "Magnetic Attraction",
          description:
            "Enhance your natural appeal and draw people in with scientifically-backed pheromone compounds.",
        },
        {
          icon: "🔗",
          title: "Break Barriers",
          description:
            "Overcome social anxiety and build unshakeable confidence in any situation.",
        },
        {
          icon: "👑",
          title: "Command Respect",
          description:
            "Project dominance and leadership through your enhanced presence and aura.",
        },
      ],
      d = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
      },
      m = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };
    function x() {
      let { elementRef: e, hasIntersected: i } = l({
        threshold: 0.2,
        triggerOnce: !0,
      });
      return (0, t.jsxs)("section", {
        ref: e,
        className: "py-20 px-4 sm:px-6 lg:px-8 bg-charcoal relative",
        children: [
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-b from-gold/8 via-gold/5 to-gold/10 pointer-events-none",
          }),
          (0, t.jsx)("div", {
            className: "max-w-7xl mx-auto relative z-10",
            children: (0, t.jsx)(a.motion.div, {
              className: "grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12",
              variants: d,
              initial: "hidden",
              animate: i ? "visible" : "hidden",
              children: c.map((e, i) =>
                (0, t.jsxs)(
                  a.motion.div,
                  {
                    className:
                      "text-center p-8 rounded-lg bg-charcoal/50 border border-gold/20 hover:border-gold/50 transition-all duration-300",
                    variants: m,
                    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-6xl mb-6",
                        children: e.icon,
                      }),
                      (0, t.jsx)("h3", {
                        className:
                          "text-2xl font-serif font-bold shiny-gold-text mb-4 uppercase",
                        children: e.title,
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-300 leading-relaxed",
                        children: e.description,
                      }),
                    ],
                  },
                  i,
                ),
              ),
            }),
          }),
        ],
      });
    }
    e.i(47167);
    var h = e.i(31178),
      p = e.i(47414),
      u = e.i(74008),
      g = e.i(21476),
      b = e.i(72846),
      f = r,
      v = e.i(37806);
    function y(e, t) {
      if ("function" == typeof e) return e(t);
      null != e && (e.current = t);
    }
    class j extends f.Component {
      getSnapshotBeforeUpdate(e) {
        let t = this.props.childRef.current;
        if (t && e.isPresent && !this.props.isPresent) {
          let e = t.offsetParent,
            a = ((0, b.isHTMLElement)(e) && e.offsetWidth) || 0,
            i = this.props.sizeRef.current;
          ((i.height = t.offsetHeight || 0),
            (i.width = t.offsetWidth || 0),
            (i.top = t.offsetTop),
            (i.left = t.offsetLeft),
            (i.right = a - i.width - i.left));
        }
        return null;
      }
      componentDidUpdate() {}
      render() {
        return this.props.children;
      }
    }
    function w({ children: e, isPresent: a, anchorX: i, root: n }) {
      let s = (0, f.useId)(),
        o = (0, f.useRef)(null),
        l = (0, f.useRef)({ width: 0, height: 0, top: 0, left: 0, right: 0 }),
        { nonce: c } = (0, f.useContext)(v.MotionConfigContext),
        d = (function (...e) {
          return r.useCallback(
            (function (...e) {
              return (t) => {
                let a = !1,
                  i = e.map((e) => {
                    let i = y(e, t);
                    return (a || "function" != typeof i || (a = !0), i);
                  });
                if (a)
                  return () => {
                    for (let t = 0; t < i.length; t++) {
                      let a = i[t];
                      "function" == typeof a ? a() : y(e[t], null);
                    }
                  };
              };
            })(...e),
            e,
          );
        })(o, e?.ref);
      return (
        (0, f.useInsertionEffect)(() => {
          let { width: e, height: t, top: r, left: d, right: m } = l.current;
          if (a || !o.current || !e || !t) return;
          let x = "left" === i ? `left: ${d}` : `right: ${m}`;
          o.current.dataset.motionPopId = s;
          let h = document.createElement("style");
          c && (h.nonce = c);
          let p = n ?? document.head;
          return (
            p.appendChild(h),
            h.sheet &&
              h.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${x}px !important;
            top: ${r}px !important;
          }
        `),
            () => {
              p.contains(h) && p.removeChild(h);
            }
          );
        }, [a]),
        (0, t.jsx)(j, {
          isPresent: a,
          childRef: o,
          sizeRef: l,
          children: f.cloneElement(e, { ref: d }),
        })
      );
    }
    let N = ({
      children: e,
      initial: a,
      isPresent: i,
      onExitComplete: n,
      custom: s,
      presenceAffectsLayout: o,
      mode: l,
      anchorX: c,
      root: d,
    }) => {
      let m = (0, p.useConstant)(F),
        x = (0, r.useId)(),
        h = !0,
        u = (0, r.useMemo)(
          () => (
            (h = !1),
            {
              id: x,
              initial: a,
              isPresent: i,
              custom: s,
              onExitComplete: (e) => {
                for (let t of (m.set(e, !0), m.values())) if (!t) return;
                n && n();
              },
              register: (e) => (m.set(e, !1), () => m.delete(e)),
            }
          ),
          [i, m, n],
        );
      return (
        o && h && (u = { ...u }),
        (0, r.useMemo)(() => {
          m.forEach((e, t) => m.set(t, !1));
        }, [i]),
        r.useEffect(() => {
          i || m.size || !n || n();
        }, [i]),
        "popLayout" === l &&
          (e = (0, t.jsx)(w, {
            isPresent: i,
            anchorX: c,
            root: d,
            children: e,
          })),
        (0, t.jsx)(g.PresenceContext.Provider, { value: u, children: e })
      );
    };
    function F() {
      return new Map();
    }
    var k = e.i(64978);
    let C = (e) => e.key || "";
    function D(e) {
      let t = [];
      return (
        r.Children.forEach(e, (e) => {
          (0, r.isValidElement)(e) && t.push(e);
        }),
        t
      );
    }
    let E = ({
      children: e,
      custom: a,
      initial: i = !0,
      onExitComplete: n,
      presenceAffectsLayout: s = !0,
      mode: o = "sync",
      propagate: l = !1,
      anchorX: c = "left",
      root: d,
    }) => {
      let [m, x] = (0, k.usePresence)(l),
        g = (0, r.useMemo)(() => D(e), [e]),
        b = l && !m ? [] : g.map(C),
        f = (0, r.useRef)(!0),
        v = (0, r.useRef)(g),
        y = (0, p.useConstant)(() => new Map()),
        [j, w] = (0, r.useState)(g),
        [F, E] = (0, r.useState)(g);
      (0, u.useIsomorphicLayoutEffect)(() => {
        ((f.current = !1), (v.current = g));
        for (let e = 0; e < F.length; e++) {
          let t = C(F[e]);
          b.includes(t) ? y.delete(t) : !0 !== y.get(t) && y.set(t, !1);
        }
      }, [F, b.length, b.join("-")]);
      let S = [];
      if (g !== j) {
        let e = [...g];
        for (let t = 0; t < F.length; t++) {
          let a = F[t],
            i = C(a);
          b.includes(i) || (e.splice(t, 0, a), S.push(a));
        }
        return ("wait" === o && S.length && (e = S), E(D(e)), w(g), null);
      }
      let { forceRender: P } = (0, r.useContext)(h.LayoutGroupContext);
      return (0, t.jsx)(t.Fragment, {
        children: F.map((e) => {
          let r = C(e),
            h = (!l || !!m) && (g === F || b.includes(r));
          return (0, t.jsx)(
            N,
            {
              isPresent: h,
              initial: (!f.current || !!i) && void 0,
              custom: a,
              presenceAffectsLayout: s,
              mode: o,
              root: d,
              onExitComplete: h
                ? void 0
                : () => {
                    if (!y.has(r)) return;
                    y.set(r, !0);
                    let e = !0;
                    (y.forEach((t) => {
                      t || (e = !1);
                    }),
                      e && (P?.(), E(v.current), l && x?.(), n && n()));
                  },
              anchorX: c,
              children: e,
            },
            r,
          );
        }),
      });
    };
    var S = e.i(74080);
    function P({ isOpen: e, onClose: i, children: n }) {
      return (
        (0, r.useEffect)(
          () => (
            e
              ? (document.body.style.overflow = "hidden")
              : (document.body.style.overflow = "unset"),
            () => {
              document.body.style.overflow = "unset";
            }
          ),
          [e],
        ),
        (0, r.useEffect)(() => {
          let t = (e) => {
            "Escape" === e.key && i();
          };
          return (
            e && window.addEventListener("keydown", t),
            () => {
              window.removeEventListener("keydown", t);
            }
          );
        }, [e, i]),
        (0, S.createPortal)(
          (0, t.jsx)(E, {
            children:
              e &&
              (0, t.jsx)(t.Fragment, {
                children: (0, t.jsx)(a.motion.div, {
                  className:
                    "fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  onClick: i,
                  children: (0, t.jsxs)(a.motion.div, {
                    className: "relative z-10",
                    initial: { opacity: 0, scale: 0.9, y: 20 },
                    animate: { opacity: 1, scale: 1, y: 0 },
                    exit: { opacity: 0, scale: 0.9, y: 20 },
                    transition: { duration: 0.3 },
                    onClick: (e) => e.stopPropagation(),
                    children: [
                      (0, t.jsx)("button", {
                        onClick: i,
                        className:
                          "absolute -top-10 right-0 text-[#FFD700] hover:text-white text-2xl font-bold transition-colors",
                        "aria-label": "Close modal",
                        children: "×",
                      }),
                      n,
                    ],
                  }),
                }),
              }),
          }),
          document.body,
        )
      );
    }
    let z = [
        "Pheromones activate the vomeronasal organ (VNO) in humans",
        "Studies show increased attraction ratings by 40-60% in controlled trials",
        "Androstenone and androstenol enhance perceived dominance and masculinity",
        "Published in Journal of Neuroscience, Nature, and Hormones & Behavior",
      ],
      T = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
    function A() {
      let { elementRef: e, hasIntersected: i } = l({
          threshold: 0.2,
          triggerOnce: !0,
        }),
        [n, s] = (0, r.useState)(!1);
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsxs)("section", {
            id: "science",
            ref: e,
            className:
              "py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-charcoal to-charcoal/95 relative",
            children: [
              (0, t.jsx)("div", {
                className:
                  "absolute inset-0 bg-gradient-to-b from-gold/10 via-gold/6 to-gold/12 pointer-events-none",
              }),
              (0, t.jsx)("div", {
                className: "max-w-7xl mx-auto relative z-10",
                children: (0, t.jsxs)(a.motion.div, {
                  className:
                    "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                  initial: "hidden",
                  animate: i ? "visible" : "hidden",
                  children: [
                    (0, t.jsxs)(a.motion.div, {
                      variants: T,
                      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                      children: [
                        (0, t.jsx)("h2", {
                          className:
                            "text-4xl md:text-5xl font-serif font-bold shiny-gold-text mb-8 uppercase",
                          children: "The Science Behind Attraction",
                        }),
                        (0, t.jsx)("ul", {
                          className: "space-y-4",
                          children: z.map((e, i) =>
                            (0, t.jsxs)(
                              a.motion.li,
                              {
                                className:
                                  "flex items-start gap-4 text-gray-300",
                                variants: T,
                                transition: {
                                  duration: 0.6,
                                  ease: [0.4, 0, 0.2, 1],
                                },
                                children: [
                                  (0, t.jsx)("span", {
                                    className: "text-[#FFD700] text-xl mt-1",
                                    children: "•",
                                  }),
                                  (0, t.jsx)("span", {
                                    className: "text-lg leading-relaxed",
                                    children: e,
                                  }),
                                ],
                              },
                              i,
                            ),
                          ),
                        }),
                        (0, t.jsx)("button", {
                          onClick: () => s(!0),
                          className:
                            "mt-8 px-6 py-3 bg-gold text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 hover:shadow-xl transition-all duration-300",
                          children: "Read Full Whitepaper",
                        }),
                      ],
                    }),
                    (0, t.jsx)(a.motion.div, {
                      className: "relative",
                      variants: T,
                      children: (0, t.jsxs)("div", {
                        className:
                          "bg-charcoal/50 border-2 border-gold/30 rounded-lg p-8",
                        children: [
                          (0, t.jsxs)("svg", {
                            viewBox: "0 0 400 300",
                            className: "w-full h-auto",
                            xmlns: "http://www.w3.org/2000/svg",
                            children: [
                              (0, t.jsx)("circle", {
                                cx: "100",
                                cy: "150",
                                r: "20",
                                fill: "#D4AF37",
                                opacity: "0.8",
                                children: (0, t.jsx)("animate", {
                                  attributeName: "r",
                                  values: "20;25;20",
                                  dur: "2s",
                                  repeatCount: "indefinite",
                                }),
                              }),
                              (0, t.jsx)("circle", {
                                cx: "200",
                                cy: "100",
                                r: "15",
                                fill: "#D4AF37",
                                opacity: "0.6",
                                children: (0, t.jsx)("animate", {
                                  attributeName: "r",
                                  values: "15;20;15",
                                  dur: "2.5s",
                                  repeatCount: "indefinite",
                                }),
                              }),
                              (0, t.jsx)("circle", {
                                cx: "300",
                                cy: "150",
                                r: "18",
                                fill: "#D4AF37",
                                opacity: "0.7",
                                children: (0, t.jsx)("animate", {
                                  attributeName: "r",
                                  values: "18;23;18",
                                  dur: "2.2s",
                                  repeatCount: "indefinite",
                                }),
                              }),
                              (0, t.jsx)("rect", {
                                x: "150",
                                y: "200",
                                width: "100",
                                height: "40",
                                rx: "5",
                                fill: "#C21807",
                                opacity: "0.5",
                              }),
                              (0, t.jsx)("rect", {
                                x: "250",
                                y: "200",
                                width: "100",
                                height: "40",
                                rx: "5",
                                fill: "#C21807",
                                opacity: "0.5",
                              }),
                              (0, t.jsx)("line", {
                                x1: "100",
                                y1: "150",
                                x2: "200",
                                y2: "220",
                                stroke: "#D4AF37",
                                strokeWidth: "2",
                                opacity: "0.5",
                              }),
                              (0, t.jsx)("line", {
                                x1: "200",
                                y1: "100",
                                x2: "250",
                                y2: "220",
                                stroke: "#D4AF37",
                                strokeWidth: "2",
                                opacity: "0.5",
                              }),
                              (0, t.jsx)("line", {
                                x1: "300",
                                y1: "150",
                                x2: "300",
                                y2: "220",
                                stroke: "#D4AF37",
                                strokeWidth: "2",
                                opacity: "0.5",
                              }),
                              (0, t.jsx)("text", {
                                x: "50",
                                y: "80",
                                fill: "#D4AF37",
                                fontSize: "14",
                                fontWeight: "bold",
                                children: "Pheromone Molecules",
                              }),
                              (0, t.jsx)("text", {
                                x: "150",
                                y: "250",
                                fill: "#C21807",
                                fontSize: "14",
                                fontWeight: "bold",
                                children: "Receptor Sites",
                              }),
                            ],
                          }),
                          (0, t.jsx)("p", {
                            className: "text-center text-gray-400 mt-4 text-sm",
                            children:
                              "Pheromone molecules binding to receptor sites",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
          (0, t.jsx)(P, {
            isOpen: n,
            onClose: () => s(!1),
            children: (0, t.jsxs)("div", {
              className:
                "bg-charcoal p-8 rounded-lg max-w-4xl max-h-[80vh] overflow-y-auto",
              children: [
                (0, t.jsx)("h3", {
                  className:
                    "text-3xl font-serif font-bold text-gold mb-6 uppercase",
                  children: "Scientific Whitepaper",
                }),
                (0, t.jsxs)("div", {
                  className: "prose prose-invert max-w-none",
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-gray-300 mb-4",
                      children:
                        "This whitepaper contains comprehensive research on human pheromones and their effects on attraction and social behavior.",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-gray-300 mb-4",
                      children: (0, t.jsx)("strong", {
                        children: "Key Findings:",
                      }),
                    }),
                    (0, t.jsxs)("ul", {
                      className:
                        "list-disc list-inside text-gray-300 space-y-2 mb-6",
                      children: [
                        (0, t.jsx)("li", {
                          children:
                            "Human pheromones activate the vomeronasal organ, influencing subconscious attraction",
                        }),
                        (0, t.jsx)("li", {
                          children:
                            "Controlled studies demonstrate 40-60% increase in attraction ratings",
                        }),
                        (0, t.jsx)("li", {
                          children:
                            "Androstenone and androstenol enhance perceived dominance and masculinity",
                        }),
                        (0, t.jsx)("li", {
                          children:
                            "Research published in peer-reviewed journals including Journal of Neuroscience",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "text-gray-400 text-sm",
                      children:
                        "Full whitepaper PDF would be embedded here in production.",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
    }
    var I = e.i(56625),
      BN = e.i(900001);
    function R({ product: e }) {
      let { addItem: i } = (0, I.useCart)(),
        [n, s] = (0, r.useState)(!1),
        [o, l] = (0, r.useState)(!1),
        c = () => {
          i(e);
        };
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsxs)(a.motion.div, {
            className:
              "bg-charcoal/50 border border-gold/20 rounded-lg overflow-hidden hover:border-gold/50 transition-all duration-300 gpu-accelerated",
            onHoverStart: () => l(!0),
            onHoverEnd: () => l(!1),
            whileHover: {
              y: -8,
              boxShadow: "0 20px 40px rgba(212, 175, 55, 0.3)",
            },
            children: [
              (0, t.jsx)("div", {
                className: "relative overflow-hidden aspect-square",
                children: (0, t.jsx)(a.motion.img, {
                  src: e.image,
                  alt: e.title,
                  className: "w-full h-full object-cover",
                  loading: "lazy",
                  whileHover: { scale: 1.1 },
                  transition: { duration: 0.3 },
                }),
              }),
              (0, t.jsxs)("div", {
                className: "p-6",
                children: [
                  (0, t.jsx)("h3", {
                    className:
                      "text-xl font-serif font-bold shiny-gold-text mb-2 uppercase",
                    children: e.title,
                  }),
                  (0, t.jsx)("p", {
                    className: "text-gray-400 text-sm mb-4",
                    children: e.tagline,
                  }),
                  (0, t.jsxs)("p", {
                    className: "text-2xl font-bold text-white mb-6",
                    children: [globalThis.__SITE__.currency, e.price.toFixed(2)],
                  }),
                  (0, t.jsx)(BN.BuyNowButton, {
                    product: e,
                    className:
                      "w-full mb-3 px-6 py-3 bg-gold text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 hover:shadow-xl transition-all duration-300",
                  }),
                  (0, t.jsxs)("div", {
                    className: "flex flex-col sm:flex-row gap-3",
                    children: [
                      (0, t.jsx)("button", {
                        onClick: c,
                        className:
                          "flex-1 px-6 py-3 bg-[#FFD700] text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 hover:shadow-xl transition-all duration-300",
                        children: "Add to Cart",
                      }),
                      (0, t.jsx)("button", {
                        onClick: () => s(!0),
                        className:
                          "flex-1 px-6 py-3 border-2 border-[#FFD700] text-[#FFD700] font-bold uppercase tracking-wider rounded-sm hover:bg-[#FFD700] hover:text-charcoal transition-all duration-300",
                        children: "Quick View",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)(P, {
            isOpen: n,
            onClose: () => s(!1),
            children: (0, t.jsx)("div", {
              className:
                "bg-charcoal p-8 rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto",
              children: (0, t.jsxs)("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                children: [
                  (0, t.jsx)("div", {
                    className: "relative aspect-square",
                    children: (0, t.jsx)("img", {
                      src: e.image,
                      alt: e.title,
                      className: "w-full h-full object-cover rounded-lg",
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("h3", {
                        className:
                          "text-3xl font-serif font-bold shiny-gold-text mb-4 uppercase",
                        children: e.title,
                      }),
                      (0, t.jsxs)("p", {
                        className: "text-xl text-white mb-4",
                        children: [globalThis.__SITE__.currency, e.price.toFixed(2)],
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-300 mb-6 leading-relaxed",
                        children: e.description,
                      }),
                      (0, t.jsx)("button", {
                        onClick: () => {
                          (c(), s(!1));
                        },
                        className:
                          "w-full px-6 py-4 bg-[#FFD700] text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 hover:shadow-xl transition-all duration-300",
                        children: "Add to Cart",
                      }),
                      (0, t.jsx)(BN.BuyNowButton, {
                        product: e,
                        className:
                          "w-full mt-4 px-6 py-4 border-2 border-[#FFD700] text-[#FFD700] font-bold uppercase tracking-wider rounded-sm hover:bg-[#FFD700] hover:text-charcoal transition-all duration-300",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        ],
      });
    }
    let O = globalThis.__SITE__.mergeProducts([
        {
          id: "1",
          title: "Pheromone Soap",
          tagline: "Daily dominance in every wash",
          price: 49.99,
          image: "/soap.jpeg",
          description:
            "Premium pheromone-infused soap that enhances your natural scent profile. Formulated with Coleus forskohlii and Celery extract for maximum attraction power.",
          category: "soap",
        },
        {
          id: "2",
          title: "Pheromone Soap Pro",
          tagline: "Enhanced formula for maximum impact",
          price: 59.99,
          image: "/soap1.jpeg",
          description:
            "Advanced pheromone soap with enhanced concentration. Perfect for special occasions when you need maximum attraction power. Contains premium ingredients for lasting effect.",
          category: "soap",
        },
        {
          id: "3",
          title: "Pheromone Soap Elite",
          tagline: "Ultimate luxury, ultimate attraction",
          price: 79.99,
          image: "/soap2.jpeg",
          description:
            "The most premium pheromone soap in our collection. Crafted with the finest ingredients and highest pheromone concentration. Experience the ultimate in attraction enhancement.",
          category: "soap",
        },
      ]),
      H = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
      },
      W = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
    function B() {
      let { elementRef: e, hasIntersected: i } = l({
        threshold: 0.2,
        triggerOnce: !0,
      });
      return (0, t.jsxs)("section", {
        id: "products",
        ref: e,
        className: "py-20 px-4 sm:px-6 lg:px-8 bg-charcoal relative",
        children: [
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-b from-gold/8 via-gold/5 to-gold/10 pointer-events-none",
          }),
          (0, t.jsxs)("div", {
            className: "max-w-7xl mx-auto relative z-10",
            children: [
              (0, t.jsx)(a.motion.h2, {
                className:
                  "text-4xl md:text-5xl font-serif font-bold shiny-gold-text mb-12 text-center uppercase",
                initial: { opacity: 0, y: 20 },
                animate: i ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                transition: { duration: 0.6 },
                children: "Choose Your Weapon",
              }),
              (0, t.jsx)(a.motion.div, {
                className:
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12",
                variants: H,
                initial: "hidden",
                animate: i ? "visible" : "hidden",
                children: O.map((e) =>
                  (0, t.jsx)(
                    a.motion.div,
                    {
                      variants: W,
                      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                      children: (0, t.jsx)(R, { product: e }),
                    },
                    e.id,
                  ),
                ),
              }),
            ],
          }),
        ],
      });
    }
    let M = [
      {
        id: "1",
        name: "Marcus T.",
        age: 28,
        photo:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
        quote:
          "Within two weeks, I noticed a significant difference. Women approach me more, and my confidence has skyrocketed.",
        rating: 5,
      },
      {
        id: "2",
        name: "Jake R.",
        age: 32,
        photo:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
        quote:
          "This product changed my life. The science is real, and the results speak for themselves.",
        rating: 5,
      },
      {
        id: "3",
        name: "David K.",
        age: 24,
        photo:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
        quote:
          "I was skeptical at first, but the pheromone soap and tablets work. My dating life has never been better.",
        rating: 5,
      },
    ];
    function q() {
      let { elementRef: e, hasIntersected: i } = l({
          threshold: 0.2,
          triggerOnce: !0,
        }),
        [n, s] = (0, r.useState)(0);
      (0, r.useEffect)(() => {
        if (!i) return;
        let e = setInterval(() => {
          s((e) => (e + 1) % M.length);
        }, 5e3);
        return () => clearInterval(e);
      }, [i]);
      let o = M[n];
      return (0, t.jsxs)("section", {
        ref: e,
        className:
          "py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-charcoal/95 to-charcoal relative",
        children: [
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-b from-gold/10 via-gold/6 to-gold/8 pointer-events-none",
          }),
          (0, t.jsxs)("div", {
            className: "max-w-4xl mx-auto relative z-10",
            children: [
              (0, t.jsx)(a.motion.h2, {
                className:
                  "text-4xl md:text-5xl font-serif font-bold shiny-gold-text mb-12 text-center uppercase",
                initial: { opacity: 0, y: 20 },
                animate: i ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                transition: { duration: 0.6 },
                children: "Real Results, Real Men",
              }),
              (0, t.jsx)(E, {
                mode: "wait",
                children: (0, t.jsxs)(
                  a.motion.div,
                  {
                    className:
                      "bg-charcoal/50 border-2 border-gold/30 rounded-lg p-8 md:p-12 text-center",
                    initial: { opacity: 0, x: 50 },
                    animate: { opacity: 1, x: 0 },
                    exit: { opacity: 0, x: -50 },
                    transition: { duration: 0.5 },
                    children: [
                      (0, t.jsx)("div", {
                        className: "flex justify-center gap-1 mb-6",
                        children: Array.from({ length: o.rating }).map((e, a) =>
                          (0, t.jsx)(
                            "span",
                            { className: "text-2xl text-gold", children: "★" },
                            a,
                          ),
                        ),
                      }),
                      (0, t.jsxs)("p", {
                        className:
                          "text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed italic",
                        children: ['"', o.quote, '"'],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex items-center justify-center gap-4",
                        children: [
                          (0, t.jsx)("img", {
                            src: o.photo,
                            alt: o.name,
                            className:
                              "w-16 h-16 rounded-full object-cover border-2 border-gold",
                          }),
                          (0, t.jsxs)("div", {
                            className: "text-left",
                            children: [
                              (0, t.jsx)("p", {
                                className: "text-gold font-bold text-lg",
                                children: o.name,
                              }),
                              (0, t.jsxs)("p", {
                                className: "text-gray-400 text-sm",
                                children: ["Age ", o.age],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  n,
                ),
              }),
              (0, t.jsx)("div", {
                className: "flex justify-center gap-2 mt-8",
                children: M.map((e, a) =>
                  (0, t.jsx)(
                    "button",
                    {
                      onClick: () => {
                        s(a);
                      },
                      className: `w-3 h-3 rounded-full transition-all duration-300 ${a === n ? "bg-gold w-8" : "bg-gold/30"}`,
                      "aria-label": `Go to testimonial ${a + 1}`,
                    },
                    a,
                  ),
                ),
              }),
            ],
          }),
        ],
      });
    }
    let $ = [
      {
        id: "1",
        name: "Coleus Forskohlii",
        scientificName: "Plectranthus barbatus",
        image: globalThis.__SITE__.img(
          "ingredient1",
          "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=400&q=80",
        ),
        benefits: [
          "Boosts testosterone precursors naturally",
          "Enhances metabolic function",
          "Supports overall hormonal balance",
        ],
        description:
          "A powerful herb that naturally increases cAMP levels, supporting testosterone production and enhancing your natural pheromone profile.",
      },
      {
        id: "2",
        name: "Camellia Sinensis",
        scientificName: "Green Tea Extract",
        image: globalThis.__SITE__.img(
          "ingredient2",
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
        ),
        benefits: [
          "Enhances skin pheromone emission",
          "Rich in antioxidants",
          "Improves skin health and radiance",
        ],
        description:
          "Premium green tea extract that optimizes your skin's ability to emit natural pheromones, making you more attractive.",
      },
      {
        id: "3",
        name: "Celery Extract",
        scientificName: "Apium graveolens",
        image: globalThis.__SITE__.img(
          "ingredient3",
          "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80",
        ),
        benefits: [
          "Contains androstenone & androstenol",
          "Natural scent signal compounds",
          "Proven attraction enhancement",
        ],
        description:
          "Rich in natural androstenone and androstenol, the same compounds that signal dominance and attraction in nature.",
      },
    ];
    function L() {
      let { elementRef: e, hasIntersected: i } = l({
          threshold: 0.2,
          triggerOnce: !0,
        }),
        [n, s] = (0, r.useState)(0);
      return (0, t.jsxs)("section", {
        ref: e,
        className: "py-20 px-4 sm:px-6 lg:px-8 bg-charcoal relative",
        children: [
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-b from-gold/8 via-gold/5 to-gold/10 pointer-events-none",
          }),
          (0, t.jsxs)("div", {
            className: "max-w-7xl mx-auto relative z-10",
            children: [
              (0, t.jsx)(a.motion.h2, {
                className:
                  "text-4xl md:text-5xl font-serif font-bold shiny-gold-text mb-12 text-center uppercase",
                initial: { opacity: 0, y: 20 },
                animate: i ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                transition: { duration: 0.6 },
                children: "All-Natural Powerhouse Ingredients",
              }),
              (0, t.jsx)("div", {
                className: "flex flex-wrap justify-center gap-4 mb-12",
                children: $.map((e, a) =>
                  (0, t.jsx)(
                    "button",
                    {
                      onClick: () => s(a),
                      className: `px-6 py-3 font-bold uppercase tracking-wider transition-all duration-300 ${n === a ? "bg-gold text-charcoal" : "bg-charcoal/50 border-2 border-[#FFD700]/30 text-[#FFD700] hover:border-[#FFD700]"}`,
                      children: e.name,
                    },
                    e.id,
                  ),
                ),
              }),
              (0, t.jsx)(E, {
                mode: "wait",
                children: (0, t.jsxs)(
                  a.motion.div,
                  {
                    className:
                      "grid grid-cols-1 md:grid-cols-2 gap-8 items-center",
                    initial: { opacity: 0, x: 20 },
                    animate: { opacity: 1, x: 0 },
                    exit: { opacity: 0, x: -20 },
                    transition: { duration: 0.5 },
                    children: [
                      (0, t.jsx)("div", {
                        className:
                          "relative aspect-square rounded-lg overflow-hidden border-2 border-gold/30",
                        children: (0, t.jsx)("img", {
                          src: $[n].image,
                          alt: $[n].name,
                          className: "w-full h-full object-cover",
                          loading: "lazy",
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("h3", {
                            className:
                              "text-3xl font-serif font-bold shiny-gold-text mb-2 uppercase",
                            children: $[n].name,
                          }),
                          (0, t.jsx)("p", {
                            className: "text-[#FFD700]/70 italic mb-4",
                            children: $[n].scientificName,
                          }),
                          (0, t.jsx)("p", {
                            className: "text-gray-300 mb-6 leading-relaxed",
                            children: $[n].description,
                          }),
                          (0, t.jsx)("ul", {
                            className: "space-y-3",
                            children: $[n].benefits.map((e, a) =>
                              (0, t.jsxs)(
                                "li",
                                {
                                  className:
                                    "flex items-start gap-3 text-gray-300",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className: "text-[#FFD700] text-xl mt-1",
                                      children: "✓",
                                    }),
                                    (0, t.jsx)("span", { children: e }),
                                  ],
                                },
                                a,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  },
                  n,
                ),
              }),
            ],
          }),
        ],
      });
    }
    let U = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1 },
      },
      V = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
      X = (e) => {
        let t = document.getElementById(e);
        t && t.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    function Y() {
      let { elementRef: e, hasIntersected: i } = l({
        threshold: 0.2,
        triggerOnce: !0,
      });
      return (0, t.jsxs)("section", {
        ref: e,
        className:
          "relative py-20 px-4 sm:px-6 lg:px-8 bg-charcoal overflow-hidden",
        children: [
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-b from-gold/15 via-gold/10 to-gold/18 pointer-events-none",
          }),
          (0, t.jsx)("div", {
            className: "absolute inset-0 opacity-10",
            children: (0, t.jsxs)("svg", {
              className: "w-full h-full",
              xmlns: "http://www.w3.org/2000/svg",
              children: [
                (0, t.jsx)("defs", {
                  children: (0, t.jsx)("pattern", {
                    id: "grid",
                    width: "40",
                    height: "40",
                    patternUnits: "userSpaceOnUse",
                    children: (0, t.jsx)("path", {
                      d: "M 40 0 L 0 0 0 40",
                      fill: "none",
                      stroke: "#D4AF37",
                      strokeWidth: "1",
                    }),
                  }),
                }),
                (0, t.jsx)("rect", {
                  width: "100%",
                  height: "100%",
                  fill: "url(#grid)",
                }),
              ],
            }),
          }),
          (0, t.jsxs)(a.motion.div, {
            className: "relative z-10 max-w-4xl mx-auto text-center",
            variants: U,
            initial: "hidden",
            animate: i ? "visible" : "hidden",
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
            children: [
              (0, t.jsx)("h2", {
                className:
                  "text-4xl md:text-5xl lg:text-6xl font-serif font-bold shiny-gold-text mb-6 uppercase",
                children: "Ready to Rule the Room?",
              }),
              (0, t.jsx)("p", {
                className: "text-xl md:text-2xl text-gray-300 mb-12",
                children: "Choose your weapon of attraction.",
              }),
              (0, t.jsxs)(a.motion.div, {
                className:
                  "flex flex-col sm:flex-row gap-6 justify-center items-center",
                variants: U,
                transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                children: [
                  (0, t.jsx)(a.motion.button, {
                    onClick: () => X("products"),
                    className:
                      "px-10 py-5 bg-gold text-charcoal font-bold text-lg uppercase tracking-wider rounded-sm hover:scale-110 hover:shadow-2xl hover:shadow-gold/50 transition-all duration-300 gpu-accelerated",
                    variants: V,
                    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
                    whileHover: { scale: 1.1 },
                    whileTap: { scale: 0.95 },
                    children: "Get Pheromone Soap",
                  }),
                  (0, t.jsx)(a.motion.button, {
                    onClick: () => X("products"),
                    className:
                      "px-10 py-5 bg-gold text-charcoal font-bold text-lg uppercase tracking-wider rounded-sm hover:scale-110 hover:shadow-2xl hover:shadow-gold/50 transition-all duration-300 gpu-accelerated",
                    variants: V,
                    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
                    whileHover: { scale: 1.1 },
                    whileTap: { scale: 0.95 },
                    children: "Get Pheromone Tablets",
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    var G = e.i(6262),
      K = e.i(28598);
    function J() {
      let [e, i] = (0, r.useState)(!0);
      return (
        (0, r.useEffect)(() => {
          let e = setTimeout(() => {
            i(!1);
          }, 1500);
          return () => clearTimeout(e);
        }, []),
        (0, t.jsx)(E, {
          children:
            e &&
            (0, t.jsx)(a.motion.div, {
              className:
                "fixed inset-0 z-50 bg-charcoal flex items-center justify-center",
              initial: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.5 },
              children: (0, t.jsxs)(a.motion.div, {
                className: "text-center",
                initial: { scale: 0.8, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                exit: { scale: 1.2, opacity: 0 },
                transition: { duration: 0.5 },
                children: [
                  (0, t.jsx)(a.motion.h1, {
                    className:
                      "text-3xl md:text-5xl font-serif font-bold shiny-gold-text mb-4 uppercase tracking-wider",
                    animate: {
                      textShadow: [
                        "0 0 20px rgba(212, 175, 55, 0.5)",
                        "0 0 40px rgba(212, 175, 55, 0.8)",
                        "0 0 20px rgba(212, 175, 55, 0.5)",
                      ],
                    },
                    transition: {
                      duration: 2,
                      repeat: 1 / 0,
                      ease: "easeInOut",
                    },
                    children: "Menpheromones",
                  }),
                  (0, t.jsx)(a.motion.div, {
                    className: "w-16 h-1 bg-gold mx-auto",
                    initial: { width: 0 },
                    animate: { width: 64 },
                    transition: { duration: 1.5, ease: [0.4, 0, 0.2, 1] },
                  }),
                ],
              }),
            }),
        })
      );
    }
    function Q() {
      let [e, i] = (0, r.useState)(!1);
      return (
        (0, r.useEffect)(() => {
          let e = () => {
            i(window.scrollY > 300);
          };
          return (
            window.addEventListener("scroll", e),
            () => window.removeEventListener("scroll", e)
          );
        }, []),
        (0, t.jsx)(E, {
          children:
            e &&
            (0, t.jsx)(a.motion.button, {
              onClick: () => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
              className:
                "fixed bottom-8 right-8 z-30 w-12 h-12 bg-gold text-charcoal rounded-full flex items-center justify-center text-2xl font-bold shadow-lg hover:scale-110 transition-all duration-300",
              initial: { opacity: 0, scale: 0 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0 },
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.9 },
              "aria-label": "Back to top",
              children: "↑",
            }),
        })
      );
    }
    function Z() {
      let {
          items: e,
          removeItem: i,
          updateQuantity: n,
          getTotalPrice: s,
          clearCart: o,
          isOpen: l,
          closeCart: c,
        } = (0, I.useCart)(),
        [d, m] = (0, r.useState)(!1);
      return ((0, r.useEffect)(() => {
        m(!0);
      }, []),
      d)
        ? (0, S.createPortal)(
            (0, t.jsx)(E, {
              children:
                l &&
                (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)(a.motion.div, {
                      className: "fixed inset-0 bg-black/80 z-[60]",
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      exit: { opacity: 0 },
                      onClick: c,
                    }),
                    (0, t.jsx)(a.motion.div, {
                      className:
                        "fixed right-0 top-0 h-full w-full sm:w-96 bg-charcoal border-l border-[#FFD700]/30 z-[60] overflow-y-auto shadow-2xl",
                      initial: { x: "100%" },
                      animate: { x: 0 },
                      exit: { x: "100%" },
                      transition: {
                        type: "spring",
                        damping: 25,
                        stiffness: 200,
                      },
                      children: (0, t.jsxs)("div", {
                        className: "p-6",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center justify-between mb-6",
                            children: [
                              (0, t.jsx)("h2", {
                                className:
                                  "text-2xl font-serif font-bold shiny-gold-text uppercase",
                                children: "Your Cart",
                              }),
                              (0, t.jsx)("button", {
                                onClick: c,
                                className:
                                  "text-[#FFD700] hover:text-white text-2xl font-bold",
                                children: "×",
                              }),
                            ],
                          }),
                          0 === e.length
                            ? (0, t.jsxs)("div", {
                                className: "text-center py-12",
                                children: [
                                  (0, t.jsx)("p", {
                                    className: "text-gray-400 mb-4",
                                    children: "Your cart is empty",
                                  }),
                                  (0, t.jsx)("button", {
                                    onClick: () => {
                                      (c(),
                                        document
                                          .getElementById("products")
                                          ?.scrollIntoView({
                                            behavior: "smooth",
                                          }));
                                    },
                                    className:
                                      "px-6 py-3 bg-[#FFD700] text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 transition-all",
                                    children: "Shop Now",
                                  }),
                                ],
                              })
                            : (0, t.jsxs)(t.Fragment, {
                                children: [
                                  (0, t.jsx)("div", {
                                    className: "space-y-4 mb-6",
                                    children: e.map((e) =>
                                      (0, t.jsxs)(
                                        "div",
                                        {
                                          className:
                                            "flex gap-4 p-4 bg-charcoal/50 border border-[#FFD700]/30 rounded-lg",
                                          children: [
                                            (0, t.jsx)("img", {
                                              src: e.image,
                                              alt: e.title,
                                              className:
                                                "w-20 h-20 object-cover rounded",
                                            }),
                                            (0, t.jsxs)("div", {
                                              className: "flex-1",
                                              children: [
                                                (0, t.jsx)("h3", {
                                                  className:
                                                    "text-[#FFD700] font-bold mb-1",
                                                  children: e.title,
                                                }),
                                                (0, t.jsxs)("p", {
                                                  className:
                                                    "text-gray-400 text-sm mb-2",
                                                  children: [
                                                    globalThis.__SITE__.currency,
                                                    e.price.toFixed(2),
                                                    " each",
                                                  ],
                                                }),
                                                (0, t.jsxs)("div", {
                                                  className:
                                                    "flex items-center gap-3",
                                                  children: [
                                                    (0, t.jsx)("button", {
                                                      onClick: () =>
                                                        n(e.id, e.quantity - 1),
                                                      className:
                                                        "w-8 h-8 bg-charcoal border border-[#FFD700]/30 text-[#FFD700] rounded hover:bg-[#FFD700] hover:text-charcoal transition-colors",
                                                      children: "−",
                                                    }),
                                                    (0, t.jsx)("span", {
                                                      className:
                                                        "text-white font-bold",
                                                      children: e.quantity,
                                                    }),
                                                    (0, t.jsx)("button", {
                                                      onClick: () =>
                                                        n(e.id, e.quantity + 1),
                                                      className:
                                                        "w-8 h-8 bg-charcoal border border-[#FFD700]/30 text-[#FFD700] rounded hover:bg-[#FFD700] hover:text-charcoal transition-colors",
                                                      children: "+",
                                                    }),
                                                    (0, t.jsx)("button", {
                                                      onClick: () => i(e.id),
                                                      className:
                                                        "ml-auto text-blood-red hover:text-red-600",
                                                      children: "Remove",
                                                    }),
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
                                      "border-t border-[#FFD700]/30 pt-4 mb-6",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        className:
                                          "flex justify-between items-center mb-4",
                                        children: [
                                          (0, t.jsx)("span", {
                                            className:
                                              "text-xl font-bold text-white",
                                            children: "Total:",
                                          }),
                                          (0, t.jsxs)("span", {
                                            className:
                                              "text-2xl font-bold shiny-gold-text",
                                            children: [globalThis.__SITE__.currency, s().toFixed(2)],
                                          }),
                                        ],
                                      }),
                                      (0, t.jsx)("button", {
                                        onClick: () => {
                                          (c(),
                                            (window.location.href =
                                              "/checkout"));
                                        },
                                        className:
                                          "w-full px-6 py-4 bg-[#FFD700] text-charcoal font-bold uppercase tracking-wider rounded-sm hover:scale-105 transition-all mb-3",
                                        children: "Checkout",
                                      }),
                                      (0, t.jsx)("button", {
                                        onClick: o,
                                        className:
                                          "w-full px-6 py-3 border-2 border-[#FFD700]/30 text-[#FFD700] font-bold uppercase tracking-wider rounded-sm hover:bg-[#FFD700] hover:text-charcoal transition-all",
                                        children: "Clear Cart",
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
            }),
            document.body,
          )
        : null;
    }
    function _() {
      return (0, t.jsxs)("main", {
        className: "min-h-screen",
        children: [
          (0, t.jsx)(J, {}),
          (0, t.jsx)(K.default, {}),
          (0, t.jsx)(o, {}),
          (0, t.jsx)(x, {}),
          (0, t.jsx)(A, {}),
          (0, t.jsx)(B, {}),
          (0, t.jsx)(q, {}),
          (0, t.jsx)(L, {}),
          (0, t.jsx)(Y, {}),
          (0, t.jsx)(G.default, {}),
          (0, t.jsx)(Q, {}),
          (0, t.jsx)(Z, {}),
        ],
      });
    }
    e.s(["default", () => _], 31713);
  },
]);

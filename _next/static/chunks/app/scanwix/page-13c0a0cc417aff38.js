(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [940],
  {
    6366: function (e, t, n) {
      Promise.resolve().then(n.t.bind(n, 413, 23)),
        Promise.resolve().then(n.t.bind(n, 876, 23)),
        Promise.resolve().then(n.bind(n, 7782)),
        Promise.resolve().then(n.bind(n, 6036)),
        Promise.resolve().then(n.bind(n, 2601));
    },
    679: function (e, t, n) {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (function (e, t) {
          for (var n in t)
            Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
        })(t, {
          unstable_getImgProps: function () {
            return unstable_getImgProps;
          },
          default: function () {
            return l;
          },
        });
      let r = n(1024),
        s = n(7929),
        i = n(2637),
        a = n(413),
        o = r._(n(9950)),
        unstable_getImgProps = (e) => {
          (0, i.warnOnce)(
            "Warning: unstable_getImgProps() is experimental and may change or be removed at any time. Use at your own risk."
          );
          let { props: t } = (0, s.getImgProps)(e, {
            defaultLoader: o.default,
            imgConf: {
              deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
              imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
              path: "/_next/image",
              loader: "default",
              dangerouslyAllowSVG: !1,
              unoptimized: !0,
            },
          });
          for (let [e, n] of Object.entries(t)) void 0 === n && delete t[e];
          return { props: t };
        },
        l = a.Image;
    },
    7782: function (e, t, n) {
      "use strict";
      n.r(t);
      var r = n(7437);
      n(2265),
        (t.default = () =>
          (0, r.jsx)(r.Fragment, {
            children: (0, r.jsxs)("div", {
              className: "container hero",
              children: [
                (0, r.jsxs)("div", {
                  className: "left",
                  children: [
                    (0, r.jsx)("h1", {
                      className: "primary-heading",
                      style: { color: "#90bc56" },
                      children: "WHAT IS SCANWIX ?",
                    }),
                    (0, r.jsx)("h2", {
                      style: { fontWeight: "normal", color: "#90bc56" },
                      children: "CUTTING-EDGE RECEIPT REWARD SOLUTION",
                    }),
                    (0, r.jsx)("p", {
                      className: "primary-text",
                      children:
                        "Scanwix™ is a powerful platform that bridges the gap between businesses and their customers by turning purchase receipts into opportunities for rewards. Customers can scan and upload receipts to earn points, enter lucky draws, or unlock special offers, fostering deeper engagement and loyalty.",
                    }),
                  ],
                }),
                (0, r.jsx)("div", {
                  className: "right",
                  children: (0, r.jsx)("img", {
                    quality: 100,
                    width: "100%",
                    height: "100%",
                    src: "/images/scanwix/scanwix.svg",
                    alt: "scanwix",
                  }),
                }),
              ],
            }),
          }));
    },
    6036: function (e, t, n) {
      "use strict";
      n.r(t);
      var r = n(7437);
      n(2265),
        n(6691),
        (t.default = () =>
          (0, r.jsx)(r.Fragment, {
            children: (0, r.jsxs)("div", {
              className: "container text-card",
              children: [
                (0, r.jsxs)("div", {
                  className: "left",
                  children: [
                    (0, r.jsx)("h2", {
                      style: { fontWeight: "normal" },
                      children: "BUILT FOR ANY INDUSTRY",
                    }),
                    (0, r.jsx)("p", {
                      className: "primary-text",
                      children:
                        "Whether you’re in FMCG, retail, hospitality, or any other sector, Scanwix™ adapts to your needs. Its customizable reward structure and scalable technology ensure it fits businesses of all sizes, providing unparalleled flexibility for campaign design and customer retention.",
                    }),
                  ],
                }),
                (0, r.jsxs)("div", {
                  className: "right",
                  children: [
                    (0, r.jsx)("h2", {
                      style: { fontWeight: "normal" },
                      children: "SCALABLE AND FUTURE-READY",
                    }),
                    (0, r.jsx)("p", {
                      className: "primary-text",
                      children:
                        "With powerful backend systems, real-time analytics, and integration capabilities, Scanwix™ is designed to grow alongside your business. Its cloud-based architecture ensures that you can run campaigns at scale, adapting to market demands and evolving customer behaviors.",
                    }),
                  ],
                }),
              ],
            }),
          }));
    },
    2601: function (e, t, n) {
      "use strict";
      n.r(t);
      var r = n(7437),
        s = n(3448),
        i = n(4033),
        a = n(2265);
      t.default = (e) => {
        let { href: t, children: n, ...o } = e,
          { setLoading: l } = (0, s.useLoading)(),
          c = (0, i.useRouter)(),
          u = (0, i.usePathname)();
        return (
          (0, a.useEffect)(() => {
            setTimeout(() => {
              l(!1);
            }, 600);
          }, [u]),
          (0, r.jsx)("a", {
            ...o,
            href: t,
            onClick: (e) => {
              if ((e.preventDefault(), u == t)) return window.location.reload();
              l(!0),
                setTimeout(() => {
                  c.push(t);
                }, 100);
            },
            children: n,
          })
        );
      };
    },
    3448: function (e, t, n) {
      "use strict";
      n.r(t),
        n.d(t, {
          LoadingProvider: function () {
            return LoadingProvider;
          },
          useLoading: function () {
            return useLoading;
          },
        });
      var r = n(7437),
        s = n(2265);
      let i = (0, s.createContext)(),
        LoadingProvider = (e) => {
          let { children: t } = e,
            [n, a] = (0, s.useState)(!0);
          return (0, r.jsx)(i.Provider, {
            value: {
              loading: n,
              setLoading: (e) => {
                a(e);
              },
            },
            children: t,
          });
        },
        useLoading = () => (0, s.useContext)(i);
    },
    876: function () {},
    6691: function (e, t, n) {
      e.exports = n(679);
    },
  },
  function (e) {
    e.O(0, [779, 971, 158, 744], function () {
      return e((e.s = 6366));
    }),
      (_N_E = e.O());
  },
]);

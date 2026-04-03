(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [931, 951],
  {
    32: function (e, t, A) {
      var i = {
        "./01.png": 3751,
        "./02.png": 8287,
        "./03.png": 6776,
        "./04.png": 5786,
        "./05.png": 4988,
        "./06.png": 343,
        "./07.png": 5300,
        "./08.png": 1305,
        "./09.png": 735,
        "./10.png": 5619,
        "./11.png": 7444,
        "./12.png": 128,
        "./13.png": 5765,
        "./14.png": 7050,
        "./15.png": 4433,
        "./16.png": 8590,
        "public/images/logos-white/01.png": 3751,
        "public/images/logos-white/02.png": 8287,
        "public/images/logos-white/03.png": 6776,
        "public/images/logos-white/04.png": 5786,
        "public/images/logos-white/05.png": 4988,
        "public/images/logos-white/06.png": 343,
        "public/images/logos-white/07.png": 5300,
        "public/images/logos-white/08.png": 1305,
        "public/images/logos-white/09.png": 735,
        "public/images/logos-white/10.png": 5619,
        "public/images/logos-white/11.png": 7444,
        "public/images/logos-white/12.png": 128,
        "public/images/logos-white/13.png": 5765,
        "public/images/logos-white/14.png": 7050,
        "public/images/logos-white/15.png": 4433,
        "public/images/logos-white/16.png": 8590,
      };
      function webpackContext(e) {
        return A(webpackContextResolve(e));
      }
      function webpackContextResolve(e) {
        if (!A.o(i, e)) {
          var t = Error("Cannot find module '" + e + "'");
          throw ((t.code = "MODULE_NOT_FOUND"), t);
        }
        return i[e];
      }
      (webpackContext.keys = function () {
        return Object.keys(i);
      }),
        (webpackContext.resolve = webpackContextResolve),
        (e.exports = webpackContext),
        (webpackContext.id = 32);
    },
    7438: function (e, t, A) {
      Promise.resolve().then(A.t.bind(A, 413, 23)),
        Promise.resolve().then(A.t.bind(A, 2472, 23)),
        Promise.resolve().then(A.bind(A, 2826)),
        Promise.resolve().then(A.bind(A, 5102)),
        Promise.resolve().then(A.bind(A, 3284)),
        Promise.resolve().then(A.bind(A, 2601));
    },
    679: function (e, t, A) {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (function (e, t) {
          for (var A in t)
            Object.defineProperty(e, A, { enumerable: !0, get: t[A] });
        })(t, {
          unstable_getImgProps: function () {
            return unstable_getImgProps;
          },
          default: function () {
            return g;
          },
        });
      let i = A(1024),
        a = A(7929),
        r = A(2637),
        n = A(413),
        s = i._(A(9950)),
        unstable_getImgProps = (e) => {
          (0, r.warnOnce)(
            "Warning: unstable_getImgProps() is experimental and may change or be removed at any time. Use at your own risk."
          );
          let { props: t } = (0, a.getImgProps)(e, {
            defaultLoader: s.default,
            imgConf: {
              deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
              imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
              path: "/_next/image",
              loader: "default",
              dangerouslyAllowSVG: !1,
              unoptimized: !0,
            },
          });
          for (let [e, A] of Object.entries(t)) void 0 === A && delete t[e];
          return { props: t };
        },
        g = n.Image;
    },
    2826: function (e, t, A) {
      "use strict";
      A.r(t);
      var i = A(7437),
        a = A(2265),
        r = A(2815),
        n = A(9310),
        s = A(2601),
        g = A(3448);
      t.default = () => {
        let [e, t] = (0, a.useState)("I need"),
          [A, l] = (0, a.useState)(!1),
          { loading: o } = (0, g.useLoading)();
        return (
          (0, a.useEffect)(() => {
            if (!o) {
              let e = document.querySelector(".page__home .hero .right video"),
                { chars: t } = new n.default(".page__home .hero h1", {
                  types: "words, chars",
                }),
                A = r.default.timeline({ defaults: { delay: 0 } });
              A.fromTo(
                t,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.05, duration: 0.5, ease: "back" }
              )
                .fromTo(".page__home .hero p", { opacity: 0 }, { opacity: 1 })
                .fromTo(
                  e,
                  { opacity: 0, scale: 0 },
                  {
                    opacity: 1,
                    ease: "back",
                    scale: 1,
                    onComplete: () => e.play(),
                  },
                  "-=1.3"
                );
            }
          }, [o]),
          (0, i.jsx)(i.Fragment, {
            children: (0, i.jsxs)("div", {
              className: "container hero",
              children: [
                (0, i.jsxs)("div", {
                  className: "left",
                  children: [
                    (0, i.jsxs)("h1", {
                      className: "primary-heading",
                      style: { color: "#90bc56" },
                      children: [
                        "LET'S ",
                        (0, i.jsx)("span", {
                          style: { color: "#90bc56" },
                          children: "WIN",
                        }),
                        " DIGITAL BATTLES",
                      ],
                    }),
                    (0, i.jsx)("p", {
                      className: "primary-text",
                      children:
                        "We are a team of experienced marketers, designers, and developers who specialize in creating tailored digital strategies that help businesses of all sizes succeed in the digital world.",
                    }),
                    (0, i.jsx)(s.default, {
                      href: "/contact",
                      className: "primary-button",
                      children: "GET STARTED",
                    }),
                  ],
                }),
                (0, i.jsx)("div", {
                  className: "right",
                  children:
                    !o &&
                    (0, i.jsx)("video", {
                      muted: !0,
                      loop: !0,
                      src: "/videos/home-hero.webm",
                      children: (0, i.jsx)("source", {
                        src: "/videos/home-hero.webm",
                        type: "video/mp4",
                      }),
                    }),
                }),
              ],
            }),
          })
        );
      };
    },
    5102: function (e, t, A) {
      "use strict";
      A.r(t);
      var i = A(7437);
      function Logos() {
        let e = Array.from({ length: 16 }, (e, t) =>
          (t + 1).toString().padStart(2, "0")
        );
        return (0, i.jsx)(i.Fragment, {
          children: e.map((e) =>
            (0, i.jsx)(
              "img",
              {
                loading: "lazy",
                src: "/images/logos-white/".concat(e, ".png"),
                alt: "ShopsKey Clients",
                className: "marqueelogo desktop",
                style: { width: "auto", maxWidth: "none" },
              },
              e
            )
          ),
        });
      }
      A(6691),
        (t.default = () => {
          var e;
          return (
            (e = A(32)).keys().map(e),
            (0, i.jsx)("section", {
              className: "ticker container",
              children: (0, i.jsx)("div", {
                className: "marquee-wrapper",
                style: { overflow: "hidden" },
                children: (0, i.jsxs)("div", {
                  className: "marquee",
                  children: [(0, i.jsx)(Logos, {}), (0, i.jsx)(Logos, {})],
                }),
              }),
            })
          );
        });
    },
    3284: function (e, t, A) {
      "use strict";
      A.r(t);
      var i = A(7437),
        a = A(2669),
        r = A(6691),
        n = A.n(r);
      A(2265),
        (t.default = (e) => {
          let { title: t, partner: A, image: r } = e;
          return (0, i.jsxs)("div", {
            onMouseEnter: (e) => {
              let t = (0, a.m)(e.currentTarget);
              e.currentTarget.classList.add("active-card"),
                null == t ||
                  t.forEach((e) => {
                    e.classList.add("not-active-card");
                  });
            },
            onMouseLeave: (e) => {
              let t = e.currentTarget.parentNode.childNodes;
              t.forEach((e) => {
                e.classList.remove("active-card"),
                  e.classList.remove("not-active-card");
              });
            },
            className: "showcase-card",
            children: [
              (0, i.jsx)(n(), {
                width: 632,
                height: 632,
                quality: 100,
                src: r,
                alt: t,
              }),
              (0, i.jsx)("h2", { className: "title", children: t }),
            ],
          });
        });
    },
    2601: function (e, t, A) {
      "use strict";
      A.r(t);
      var i = A(7437),
        a = A(3448),
        r = A(4033),
        n = A(2265);
      t.default = (e) => {
        let { href: t, children: A, ...s } = e,
          { setLoading: g } = (0, a.useLoading)(),
          l = (0, r.useRouter)(),
          o = (0, r.usePathname)();
        return (
          (0, n.useEffect)(() => {
            setTimeout(() => {
              g(!1);
            }, 600);
          }, [o]),
          (0, i.jsx)("a", {
            ...s,
            href: t,
            onClick: (e) => {
              if ((e.preventDefault(), o == t)) return window.location.reload();
              g(!0),
                setTimeout(() => {
                  l.push(t);
                }, 100);
            },
            children: A,
          })
        );
      };
    },
    3448: function (e, t, A) {
      "use strict";
      A.r(t),
        A.d(t, {
          LoadingProvider: function () {
            return LoadingProvider;
          },
          useLoading: function () {
            return useLoading;
          },
        });
      var i = A(7437),
        a = A(2265);
      let r = (0, a.createContext)(),
        LoadingProvider = (e) => {
          let { children: t } = e,
            [A, n] = (0, a.useState)(!0);
          return (0, i.jsx)(r.Provider, {
            value: {
              loading: A,
              setLoading: (e) => {
                n(e);
              },
            },
            children: t,
          });
        },
        useLoading = () => (0, a.useContext)(r);
    },
    2669: function (e, t, A) {
      "use strict";
      A.d(t, {
        m: function () {
          return getSiblings;
        },
      });
      let getSiblings = (e) =>
        Array.from(e.parentNode.childNodes).filter(
          (t) => 1 === t.nodeType && t !== e
        );
    },
    2472: function () {},
    3751: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/01.ee2a776a.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAARUlEQVR42gXAIQ5AUBgA4H/MECRZec0JCA5AsEmSqDuCYs7hpN8sdGZlhFyliAivxaO3O6y28Lnckslo0IbkVCg1ao3sB7cQJDFAFV1RAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    8287: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/02.53860f15.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAQ0lEQVR42iXIIQ5AYBgA0A9Bs7mD4gpUihswQfsVSZM0t34z8+ILtdHksRnkEaGyOiS3SxsfvcVsl5zKkMXfhU6jfAGz/iCbSlnHnwAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    6776: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/03.55e11fe8.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAK0lEQVR42mPAAP8k/gn/E/8n+E/gnxSIxfBP/J/wP4l/Iv+E/omCBDB0AABP0REvrJrofgAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    5786: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/04.64f4390e.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAARElEQVR42gXAMQpAUAAA0EekZJKspFzBiRzNWVzBYGKW1N8MvpKIWGs1JpU+i7NRMDh0Nl+qsbsVBo/XmsmVLovTmQR+G2sRJ4XblZQAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    4988: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/05.c53c7379.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAANUlEQVR42mOAgH/MDAxQ8K/+X8M/i3/x/zr+Nf5r/1fG8K/5X+k/5X8u/1r+Rf3L/JfDgA4ARMUXkEfINMUAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    343: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/06.337a8265.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAOElEQVR42mNgYPjHzoAM/jX96/3n+M/hn9s/u3+2/3wY/s361/xP95/RP51/2kCszvCP9R8zsg4AL/4XrdJIGcsAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    5300: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/07.2716b7da.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAPUlEQVR42iXIMQ5AQAAEwPUKiY6I4kSuoNF4AI3/P2ZCclNOdGLxuo3yE7NTsXqUFpvJ7lIdLaJXVYMu+QBfhx+FSDMkPwAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    1305: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/08.62734c6f.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAASUlEQVR42h3LOwqAMBRFwdsJ7kHsbcXG7YiFneAHhZD02ULIVs8LSTfNyGRi4uFlrhYDGz+eC8fOKBYyN4HIR2JVKx0HJ73JVABwGSiBM7s2tQAAAABJRU5ErkJggg==",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    735: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/09.a347dc60.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAMElEQVR42mPAAP9m/Uv7F/LP9l/Wv4R/Ef+cGP5l/HP55/PP7Z/LP4d/rv/sMXQAANy3FRzXT7jqAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    5619: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/10.26b8bacc.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAASElEQVR42g3EIQ5AUAAA0H8DRWJkm01R3MJM0BSbrhI0SXYC3Q3f/L3tBYNWGTUSmzr4vA6X1WOyBKdWb9SY3fagilJFPNPJf6KdKWD1RW/kAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    7444: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/11.0db9dc24.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAL0lEQVR42mPAAP9a/hX9c/hn/8/pn8M/6X8cDP+a/+X+M/5n9c/kn9k/0386GDoAusgUI9UFG9YAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    128: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/12.5b181252.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAAPElEQVR42mMAgX+M/6z/Wf1jZICAf0xAbP7PAsQCC/5T+mf6z/ifzj+rfxYQFfz/5P+p/VP+p/lPkoEBAN2ZF6MrUIE/AAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    5765: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/13.e86f8ab1.png",
          height: 200,
          width: 400,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAQAAAAZxLZ7AAAARElEQVR42g3DIQ5AABQA0D9BUEXZYSiKpLAh0c3MFGewuewbb3thtmsdeptMhEPndHs9CmmorRbTfzCqQqmxurRyifgAyD0qONYZ4aQAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 4,
        });
    },
    7050: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/14.93e511db.png",
          height: 501,
          width: 494,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAw0lEQVR42mP4////v3//Phw7+mzypOfTpn44fuzvz59AQQag6POZM24wMNyEoZcL5gPlGN4fOHCLgeFBYtyThtrn06e8Xr/2jp7q+wP7GZ40NrxevfLjqeNvt299u3Pbh6OHn3a1P2lqZHhcW/O0u+P9/r3v9u15t3f3+wN7X69Z9aStheHjyRPPJvR+Onv6xbzZj4ryH+Zm3WZg+HD0CAPQAa/XrYXbDHTFi/nzgIIgCaAbPp469WLubKDzPp0+/R8MAMSQh47/zKczAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    4433: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/15.93e511db.png",
          height: 501,
          width: 494,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAw0lEQVR42mP4////v3//Phw7+mzypOfTpn44fuzvz59AQQag6POZM24wMNyEoZcL5gPlGN4fOHCLgeFBYtyThtrn06e8Xr/2jp7q+wP7GZ40NrxevfLjqeNvt299u3Pbh6OHn3a1P2lqZHhcW/O0u+P9/r3v9u15t3f3+wN7X69Z9aStheHjyRPPJvR+Onv6xbzZj4ryH+Zm3WZg+HD0CAPQAa/XrYXbDHTFi/nzgIIgCaAbPp469WLubKDzPp0+/R8MAMSQh47/zKczAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    8590: function (e, t, A) {
      "use strict";
      A.r(t),
        (t.default = {
          src: "/_next/static/media/16.93e511db.png",
          height: 501,
          width: 494,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAw0lEQVR42mP4////v3//Phw7+mzypOfTpn44fuzvz59AQQag6POZM24wMNyEoZcL5gPlGN4fOHCLgeFBYtyThtrn06e8Xr/2jp7q+wP7GZ40NrxevfLjqeNvt299u3Pbh6OHn3a1P2lqZHhcW/O0u+P9/r3v9u15t3f3+wN7X69Z9aStheHjyRPPJvR+Onv6xbzZj4ryH+Zm3WZg+HD0CAPQAa/XrYXbDHTFi/nzgIIgCaAbPp469WLubKDzPp0+/R8MAMSQh47/zKczAAAAAElFTkSuQmCC",
          blurWidth: 8,
          blurHeight: 8,
        });
    },
    6691: function (e, t, A) {
      e.exports = A(679);
    },
  },
  function (e) {
    e.O(0, [922, 779, 815, 310, 971, 158, 744], function () {
      return e((e.s = 7438));
    }),
      (_N_E = e.O());
  },
]);

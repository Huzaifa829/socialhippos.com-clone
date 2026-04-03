(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [979],
  {
    682: function (e, t, i) {
      Promise.resolve().then(i.t.bind(i, 2129, 23)),
        Promise.resolve().then(i.bind(i, 8509));
    },
    8509: function (e, t, i) {
      "use strict";
      i.r(t),
        i.d(t, {
          default: function () {
            return pricing;
          },
        });
      var a = i(7437),
        n = i(2265),
        s = i(1762),
        r = JSON.parse(
          '{"SOCIAL":{"essential":{"price":{"default":"999","GBP":"499","PKR":"159,999","AED":"2,399"},"inclusions":[{"title":"Month to Month","desc":"No lock-in contract"},{"title":"Any 2 Social Platforms","desc":"Facebook, Instagram, TikTok & LinkedIn"},{"title":"Ad Campaigns","desc":"Images, Videos & Carousel Ads"},{"title":"20 Posts Per Month","desc":"Posts and short-videos for all platforms"}]},"advanced":{"price":{"default":"1,999","GBP":"999","PKR":"299,999","AED":"4,799"},"inclusions":[{"title":"Month to Month","desc":"No lock-in contracts"},{"title":"4 Social Platforms","desc":"No lock-in contracts"},{"title":"Ad Campaigns","desc":"Images, Videos & Carousel Ads"},{"title":"20 Posts Per Month","desc":"Posts and short-videos for all platforms"}]}},"GOOGLE ADS":{"essential":{"price":{"default":"999","GBP":"499","PKR":"159,999","AED":"2,399"},"inclusions":[{"title":"Upto $4999 Ad Spend Google"},{"title":"Youtube and Gmail Ads"},{"title":"Google Search & Display"},{"title":"Re-targeting Campaigns"},{"title":"Initial Campaign Strategy"},{"title":"Bidding Strategy"},{"title":"Keyword Research"},{"title":"Analysis & Reporting"}]},"advanced":{"price":{"default":"1,999","GBP":"999","PKR":"299,999","AED":"4,799"},"inclusions":[{"title":"Upto $9999 Ad Spend Google"},{"title":"Youtube and Gmail Ads"},{"title":"Google Search & Display"},{"title":"Re-targeting Campaigns"},{"title":"Initial Campaign Strategy"},{"title":"Bidding Strategy"},{"title":"Keyword Research"},{"title":"Analysis & Reporting"}]}},"EMAIL":{"essential":{"price":{"default":"999","GBP":"499","PKR":"159,999","AED":"2,399"},"inclusions":[{"title":"Klaviyo Only"},{"title":"Upto 9999 contacts"},{"title":"Campaign Management"},{"title":"Template Production"},{"title":"Migration"},{"title":"Email Automation"},{"title":"List Segmentation"},{"title":"Predictive Analytics"},{"title":"Ongoing Optimization"},{"title":"Email Marketing Strategy"}]},"advanced":{"price":{"default":"1,999","GBP":"999","PKR":"299,999","AED":"4,799"},"inclusions":[{"title":"Klaviyo Only"},{"title":"Upto 19999 contacts"},{"title":"Campaign Management"},{"title":"Template Production"},{"title":"Migration"},{"title":"Email Automation"},{"title":"List Segmentation"},{"title":"Predictive Analytics"},{"title":"Ongoing Optimization"},{"title":"Email Marketing Strategy"}]}}}'
        ),
        pricing = () => {
          let [e, t] = (0, n.useState)("SOCIAL"),
            i = ["SOCIAL", "GOOGLE ADS", "EMAIL"];
          return (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)("h1", {
                className: "primary-heading",
                children: "PRICING",
              }),
              (0, a.jsx)("p", {
                className: "primary-text",
                children: "All-inclusive plans. No contract. Cancel anytime.",
              }),
              (0, a.jsx)("div", {
                className: "tabs",
                children:
                  null == i
                    ? void 0
                    : i.map((i) =>
                        (0, a.jsx)(
                          "button",
                          {
                            onClick: () => t(i),
                            className: e === i ? "active-tab" : "",
                            children: i,
                          },
                          i
                        )
                      ),
              }),
              (0, a.jsx)(s.default, { ...r[e] }),
            ],
          });
        };
    },
    2601: function (e, t, i) {
      "use strict";
      i.r(t);
      var a = i(7437),
        n = i(3448),
        s = i(4033),
        r = i(2265);
      t.default = (e) => {
        let { href: t, children: i, ...l } = e,
          { setLoading: o } = (0, n.useLoading)(),
          c = (0, s.useRouter)(),
          d = (0, s.usePathname)();
        return (
          (0, r.useEffect)(() => {
            setTimeout(() => {
              o(!1);
            }, 600);
          }, [d]),
          (0, a.jsx)("a", {
            ...l,
            href: t,
            onClick: (e) => {
              if ((e.preventDefault(), d == t)) return window.location.reload();
              o(!0),
                setTimeout(() => {
                  c.push(t);
                }, 100);
            },
            children: i,
          })
        );
      };
    },
    1762: function (e, t, i) {
      "use strict";
      i.r(t);
      var a = i(7437),
        n = i(2265),
        s = i(2601),
        r = i(2173);
      function PackageCard(e) {
        let t,
          i,
          { price: n, inclusions: r, title: l, currencyCode: o } = e;
        switch (o) {
          case "GBP":
            (t = "\xa3"), (i = n.GBP);
            break;
          case "PKR":
            (t = "Rs"), (i = n.PKR);
            break;
          case "AED":
            (t = "AED"), (i = n.AED);
            break;
          default:
            (t = "$"), (i = n.default);
        }
        return (0, a.jsxs)("div", {
          className: "package-container",
          children: [
            (0, a.jsxs)("div", {
              className: "top",
              children: [
                (0, a.jsx)("h3", { children: l }),
                (0, a.jsx)("span", {
                  children: "One request at a time. Pause or cancel anytime",
                }),
                (0, a.jsxs)("h3", {
                  className: "price z",
                  children: [t, " ", i, "/m"],
                }),
                (0, a.jsx)("span", {
                  className: "price-line",
                  children: "Pause or cancel anytime",
                }),
                (0, a.jsx)(s.default, {
                  className: "get-started",
                  href: "/contact",
                  children: "GET STARTED",
                }),
                (0, a.jsx)("a", {
                  target: "_blank",
                  rel: "noopener noreferrer",
                  href: "https://calendly.com/social-hippos/30min",
                  children: "Book a call",
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "bottom",
              children: [
                (0, a.jsx)("h5", { children: "INCLUSIONS" }),
                (0, a.jsx)("div", {
                  className: "perks",
                  children:
                    null == r
                      ? void 0
                      : r.map((e) => {
                          let { title: t, desc: i } = e;
                          return (0, a.jsxs)(
                            "div",
                            {
                              className: "perk",
                              children: [
                                (0, a.jsx)("span", {
                                  className: "title",
                                  children: t,
                                }),
                                (0, a.jsx)("span", {
                                  className: "desc",
                                  children: i,
                                }),
                              ],
                            },
                            t
                          );
                        }),
                }),
              ],
            }),
          ],
        });
      }
      t.default = (e) => {
        let { essential: t, advanced: i } = e,
          [s, l] = (0, n.useState)(null);
        return (
          (0, n.useEffect)(() => {
            let fetchCurrencyData = async () => {
              try {
                let e = await r.Z.get(
                  "https://ip-geo-location.p.rapidapi.com/ip/check",
                  {
                    params: { format: "json" },
                    headers: {
                      "X-RapidAPI-Key":
                        "c86b9ee52fmsh3157a9e6b82ce21p1d48efjsnda37ac016f2b",
                      "X-RapidAPI-Host": "ip-geo-location.p.rapidapi.com",
                    },
                  }
                );
                l(e.data.currency.code), console.log(e.data);
              } catch (e) {
                console.error(e);
              }
            };
            fetchCurrencyData();
          }, []),
          (0, a.jsxs)("div", {
            className: "container pricing",
            children: [
              (0, a.jsx)(PackageCard, {
                title: "ESSENTIAL",
                currencyCode: s,
                ...t,
              }),
              (0, a.jsx)(PackageCard, {
                title: "ADVANCED",
                currencyCode: s,
                ...i,
              }),
              (0, a.jsxs)("div", {
                className: "right",
                children: [
                  (0, a.jsxs)("div", {
                    className: "top",
                    children: [
                      (0, a.jsx)("h3", { children: "BOOK A CALL" }),
                      (0, a.jsx)("p", {
                        children:
                          "Learn more about how ShopsKey works and how it can help you.",
                      }),
                      (0, a.jsx)("a", {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        href: "https://calendly.com/social-hippos/30min",
                        children: "Book a call",
                      }),
                      (0, a.jsx)("div", {
                        className: "img",
                        children: (0, a.jsx)("img", {
                          src: "/images/solutions/pricing-1.svg",
                          alt: "pricing",
                        }),
                      }),
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    className: "bottom",
                    children: [
                      (0, a.jsx)("h3", { children: "REFERRAL PROGRAM" }),
                      (0, a.jsx)("p", {
                        children:
                          "Earn 10% monthly recurring commissions for each referral",
                      }),
                      (0, a.jsx)("a", {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        href: "https://calendly.com/social-hippos/30min",
                        children: "Join now",
                      }),
                      (0, a.jsx)("div", {
                        className: "img",
                        children: (0, a.jsx)("img", {
                          src: "/images/solutions/pricing-2.svg",
                          alt: "pricing",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        );
      };
    },
    3448: function (e, t, i) {
      "use strict";
      i.r(t),
        i.d(t, {
          LoadingProvider: function () {
            return LoadingProvider;
          },
          useLoading: function () {
            return useLoading;
          },
        });
      var a = i(7437),
        n = i(2265);
      let s = (0, n.createContext)(),
        LoadingProvider = (e) => {
          let { children: t } = e,
            [i, r] = (0, n.useState)(!0);
          return (0, a.jsx)(s.Provider, {
            value: {
              loading: i,
              setLoading: (e) => {
                r(e);
              },
            },
            children: t,
          });
        },
        useLoading = () => (0, n.useContext)(s);
    },
    2129: function () {},
    622: function (e, t, i) {
      "use strict";
      /**
       * @license React
       * react-jsx-runtime.production.min.js
       *
       * Copyright (c) Meta Platforms, Inc. and affiliates.
       *
       * This source code is licensed under the MIT license found in the
       * LICENSE file in the root directory of this source tree.
       */ var a = i(2265),
        n = Symbol.for("react.element"),
        s = Symbol.for("react.fragment"),
        r = Object.prototype.hasOwnProperty,
        l =
          a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
            .ReactCurrentOwner,
        o = { key: !0, ref: !0, __self: !0, __source: !0 };
      function q(e, t, i) {
        var a,
          s = {},
          c = null,
          d = null;
        for (a in (void 0 !== i && (c = "" + i),
        void 0 !== t.key && (c = "" + t.key),
        void 0 !== t.ref && (d = t.ref),
        t))
          r.call(t, a) && !o.hasOwnProperty(a) && (s[a] = t[a]);
        if (e && e.defaultProps)
          for (a in (t = e.defaultProps)) void 0 === s[a] && (s[a] = t[a]);
        return {
          $$typeof: n,
          type: e,
          key: c,
          ref: d,
          props: s,
          _owner: l.current,
        };
      }
      (t.Fragment = s), (t.jsx = q), (t.jsxs = q);
    },
    7437: function (e, t, i) {
      "use strict";
      e.exports = i(622);
    },
    4033: function (e, t, i) {
      e.exports = i(94);
    },
  },
  function (e) {
    e.O(0, [173, 971, 158, 744], function () {
      return e((e.s = 682));
    }),
      (_N_E = e.O());
  },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [185],
  {
    9380: function (e, i, t) {
      Promise.resolve().then(t.t.bind(t, 3994, 23)),
        Promise.resolve().then(t.t.bind(t, 7564, 23)),
        Promise.resolve().then(t.t.bind(t, 4860, 23)),
        Promise.resolve().then(t.bind(t, 1732)),
        Promise.resolve().then(t.bind(t, 2109)),
        Promise.resolve().then(t.bind(t, 4254)),
        Promise.resolve().then(t.bind(t, 2994)),
        Promise.resolve().then(t.bind(t, 3448)),
        Promise.resolve().then(t.t.bind(t, 8624, 23));
    },
    679: function (e, i, t) {
      "use strict";
      Object.defineProperty(i, "__esModule", { value: !0 }),
        (function (e, i) {
          for (var t in i)
            Object.defineProperty(e, t, { enumerable: !0, get: i[t] });
        })(i, {
          unstable_getImgProps: function () {
            return unstable_getImgProps;
          },
          default: function () {
            return l;
          },
        });
      let s = t(1024),
        a = t(7929),
        n = t(2637),
        r = t(413),
        o = s._(t(9950)),
        unstable_getImgProps = (e) => {
          (0, n.warnOnce)(
            "Warning: unstable_getImgProps() is experimental and may change or be removed at any time. Use at your own risk."
          );
          let { props: i } = (0, a.getImgProps)(e, {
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
          for (let [e, t] of Object.entries(i)) void 0 === t && delete i[e];
          return { props: i };
        },
        l = r.Image;
    },
    1732: function (e, i, t) {
      "use strict";
      t.r(i);
      var s = t(2265);
      i.default = (e) => {
        let { pixelId: i, event: t, eventData: a } = e;
        return (
          (0, s.useEffect)(() => {
            if (i) {
              let e = document.createElement("script");
              (e.async = !0),
                (e.src = "https://www.facebook.com/tr?id="
                  .concat(i, "&ev=")
                  .concat(t, "&noscript=1")),
                document.head.appendChild(e),
                a &&
                  fetch("/api/facebook/conversion", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      pixelId: i,
                      event: t,
                      eventData: a,
                    }),
                  });
            }
          }, [i, t, a]),
          null
        );
      };
    },
    2109: function (e, i, t) {
      "use strict";
      t.r(i),
        t.d(i, {
          default: function () {
            return layout_Footer;
          },
        });
      var s = t(7437);
      t(2265);
      var a = t(6691),
        n = t.n(a),
        shared_FooterSocialIcons = () =>
          (0, s.jsxs)("div", {
            className: "footer-social-icons",
            children: [
              (0, s.jsx)("a", {
                target: "_blank",
                href: "https://www.facebook.com/socialhippos",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/facebook-white.svg",
                  alt: "facebook icon",
                }),
              }),
              (0, s.jsx)("a", {
                target: "_blank",
                href: "https://www.instagram.com/socialhippos",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/instagram-white.svg",
                  alt: "instagram icon",
                }),
              }),
              (0, s.jsx)("a", {
                target: "_blank",
                href: "https://twitter.com/social_hippos",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/twitter-white.svg",
                  alt: "twitter icon",
                }),
              }),
              (0, s.jsx)("a", {
                target: "_blank",
                href: "https://www.youtube.com/@socialhippos",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/youtube-white.svg",
                  alt: "youtube icon",
                }),
              }),
              (0, s.jsx)("a", {
                target: "_blank",
                href: "https://www.linkedin.com/company/socialhippos",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/linkedin-white.svg",
                  alt: "linkedin icon",
                }),
              }),
              (0, s.jsx)("a", {
                target: "_blank",
                href: "https://www.pinterest.com/socialhippos/",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/pinterest-white.svg",
                  alt: "pinterest icon",
                }),
              }),
              (0, s.jsx)("a", {
                target: "_blank",
                href: "/",
                children: (0, s.jsx)(n(), {
                  width: 40,
                  height: 40,
                  src: "/images/icons/tiktok-white.svg",
                  alt: "tiktok icon",
                }),
              }),
            ],
          }),
        r = JSON.parse(
          '[{"name":"CONTACT","links":[{"title":"info@socialhippos.com","href":"mailto:info@socialhippos.com"},{"title":"+61 280 050 429","href":"tel:0061283193110"},{"title":"Office Locations","href":"/contact"},{"title":"Support","href":"/contact"},{"title":"Help Center","href":"/contact"}]},{"name":"SOLUTIONS","links":[{"title":"Social Media Marketing","href":"/social-media-marketing"},{"title":"Shopify Development","href":"/shopify-development"},{"title":"Influencer Marketing","href":"/influencer-marketing"},{"title":"Email Marketing","href":"/email-marketing"},{"title":"Branding & Design","href":"/branding-and-design"},{"title":"Search Engine Marketing","href":"/google-ads"},{"title":"Search Engine Optimization","href":"/search-engine-optimization"}]},{"name":"INDUSTRIES","links":[{"title":"Online Retail","href":"/online-retail"},{"title":"Food & Drink","href":"/food-and-drink"},{"title":"Real Estate","href":"/real-estate"}]},{"name":"ABOUT","links":[{"title":"About ShopsKey","href":"/about"},{"title":"Pricing","href":"/pricing"},{"title":"Contact US","href":"/contact"},{"title":"Careers","href":"/contact"}]},{"name":"RESOURCES","links":[{"title":"Blog","href":"/blog"},{"title":"Social Media Glossary","href":"/social-media-glossary"},{"title":"Search Engine Glossary","href":"/search-engine-glossary"}]}]'
        ),
        o = t(2669),
        l = t(2601),
        layout_Footer = () => {
          let handleDropDown = (e) => {
            let i = [],
              t = (0, o.m)(e.currentTarget);
            t.forEach((e) => {
              let t = e.classList.contains("footer-link-active")
                ? "remove"
                : "add";
              e.classList[t]("footer-link-active"), i.push(e);
            });
            let s = document.querySelectorAll(".footer-link-active");
            s.forEach((e) => {
              i.some((i) => i === e) ||
                e.classList.remove("footer-link-active");
            });
          };
          return (0, s.jsxs)("footer", {
            className: "footer",
            children: [
              (0, s.jsx)("div", {
                className: "container footer-top",
                children:
                  null == r
                    ? void 0
                    : r.map((e) =>
                        (0, s.jsxs)(
                          "div",
                          {
                            className: "footer-links-container",
                            children: [
                              (0, s.jsxs)("span", {
                                onClick: handleDropDown,
                                className: "footer-link-title",
                                children: [
                                  e.name,
                                  (0, s.jsx)("img", {
                                    src: "/images/icons/dropdown.svg",
                                    className: "drop-icon",
                                    alt: "dropdown",
                                  }),
                                ],
                              }),
                              e.links.map((e) => {
                                let { title: i, href: t } = e;
                                return t.startsWith("mailto:")
                                  ? (0, s.jsx)(
                                      "a",
                                      {
                                        className: "footer-link",
                                        href: t,
                                        children: i,
                                      },
                                      i
                                    )
                                  : (0, s.jsx)(
                                      l.default,
                                      {
                                        className: "footer-link",
                                        href: t,
                                        children: i,
                                      },
                                      i
                                    );
                              }),
                            ],
                          },
                          e.name
                        )
                      ),
              }),
              (0, s.jsx)("div", {
                className: "container footer-logo",
                children: (0, s.jsx)("img", {
                  src: "/images/footer-logo.svg",
                  alt: "logo",
                }),
              }),
              (0, s.jsx)("div", {
                className: "container divider",
                children: (0, s.jsx)("div", { className: "line" }),
              }),
              (0, s.jsxs)("div", {
                className: "container footer-bottom",
                children: [
                  (0, s.jsxs)("div", {
                    className: "left",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "language-select-container",
                        children: [
                          (0, s.jsx)(n(), {
                            height: 40,
                            width: 40,
                            src: "/images/icons/globe.svg",
                            alt: "Social Hippo Globe",
                          }),
                          (0, s.jsx)("span", { children: "English" }),
                          (0, s.jsx)("span", { children: "▼" }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className: "bottom-links",
                        children: [
                          (0, s.jsx)(l.default, {
                            href: "/",
                            children: "Privacy",
                          }),
                          (0, s.jsx)(l.default, {
                            href: "/",
                            children: "Terms of Services",
                          }),
                        ],
                      }),
                      (0, s.jsx)(shared_FooterSocialIcons, {}),
                      (0, s.jsxs)("div", {
                        className: "copyright",
                        children: [
                          (0, s.jsx)("span", { children: "\xa9" }),
                          (0, s.jsx)("span", {
                            children: "Copyright 2024 ShopsKey Pty Ltd",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className: "right",
                    children: (0, s.jsx)(shared_FooterSocialIcons, {}),
                  }),
                ],
              }),
            ],
          });
        };
    },
    4254: function (e, i, t) {
      "use strict";
      t.r(i),
        t.d(i, {
          default: function () {
            return layout_Navbar;
          },
        });
      var s = t(7437),
        a = t(2265),
        n = t(6691),
        r = t.n(n),
        o = t(2601),
        l = t(4033);
      let c = [
          { title: "ABOUT", href: "/about" },
          { title: "WHAT WE DO", href: "/what-we-do" },
          { title: "WORK", href: "/work" },
          { title: "SCANWIX™", href: "/scanwix" },
          { title: "BLOG", href: "/blog" },
          { title: "CONTACT", href: "/contact" },
        ],
        h = [
          { title: "Social Media Marketing", href: "/social-media-marketing" },
          { title: "Google Ads", href: "/google-ads" },
          {
            title: "Search Engine Optimization",
            href: "/search-engine-optimization",
          },
          { title: "Email Marketing", href: "/email-marketing" },
          { title: "Shopify Development", href: "/shopify-development" },
        ];
      var layout_SideMenu = (e) => {
          let { isActive: i } = e,
            t = (0, l.usePathname)();
          return (0, s.jsxs)("div", {
            className: "side-menu-overlay ".concat(
              i ? "side-menu-overlay-active" : ""
            ),
            children: [
              (0, s.jsxs)("div", {
                className: "side-menu-left ".concat(
                  i ? "side-menu-active" : ""
                ),
                children: [
                  (0, s.jsxs)("div", {
                    className: "side-menu-left-left",
                    children: [
                      (0, s.jsx)("h3", { children: "SERVICES" }),
                      (0, s.jsx)("ul", {
                        className: "side-menu-services-container",
                        children: h.map((e) => {
                          let { title: i, href: a } = e;
                          return (0, s.jsx)(
                            "li",
                            {
                              className: "side-menu-services-item",
                              children: (0, s.jsx)(o.default, {
                                className: t === a ? "active-solution" : "",
                                href: a,
                                children: i,
                              }),
                            },
                            i
                          );
                        }),
                      }),
                      (0, s.jsx)("ul", {
                        className: "side-menu-additional-links",
                        children: (0, s.jsx)("li", {
                          className: "side-menu-services-item",
                          children: (0, s.jsx)("a", {
                            href: "mailto:info@socialhippos.com",
                            children: "info@socialhippos.com",
                          }),
                        }),
                      }),
                      (0, s.jsxs)("div", {
                        className: "social-icons",
                        children: [
                          (0, s.jsx)("a", {
                            href: "https://www.facebook.com/socialhippos",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: (0, s.jsx)(r(), {
                              quality: 100,
                              width: 40,
                              height: 40,
                              src: "/images/icons/facebook.svg",
                              alt: "facebook",
                            }),
                          }),
                          (0, s.jsx)("a", {
                            href: "https://www.linkedin.com/company/socialhippos",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: (0, s.jsx)(r(), {
                              quality: 100,
                              width: 40,
                              height: 40,
                              src: "/images/icons/linkedin.svg",
                              alt: "linkedin",
                            }),
                          }),
                          (0, s.jsx)("a", {
                            href: "https://www.instagram.com/socialhippos",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: (0, s.jsx)(r(), {
                              quality: 100,
                              width: 40,
                              height: 40,
                              src: "/images/icons/instagram.svg",
                              alt: "instagram",
                            }),
                          }),
                          (0, s.jsx)("a", {
                            href: "https://www.youtube.com/@socialhippo6611",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: (0, s.jsx)(r(), {
                              quality: 100,
                              width: 40,
                              height: 40,
                              src: "/images/icons/youtube.svg",
                              alt: "youtube",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className: "side-menu-left-right",
                    children: (0, s.jsx)("ul", {
                      className: "side-menu-links-container",
                      children: c.map((e) => {
                        let { title: i, href: a } = e;
                        return (0, s.jsx)(
                          "li",
                          {
                            className: "side-menu-link",
                            children: (0, s.jsx)(o.default, {
                              style: { color: t === a ? "#90bc56" : "" },
                              href: a,
                              children: i,
                            }),
                          },
                          i
                        );
                      }),
                    }),
                  }),
                ],
              }),
              (0, s.jsx)("div", {
                className: "side-menu-right",
                children: (0, s.jsx)("img", {
                  src: "/images/sidebar.webp",
                  alt: "SideMenu",
                }),
              }),
            ],
          });
        },
        layout_Navbar = () => {
          let [e, i] = (0, a.useState)(!1),
            t = (0, l.usePathname)();
          return (
            (0, a.useEffect)(() => {
              i(!1);
            }, [t]),
            (0, s.jsx)(s.Fragment, {
              children: (0, s.jsxs)("nav", {
                className: "navbar ".concat(e ? "nav-active" : ""),
                children: [
                  (0, s.jsx)(o.default, {
                    href: "/",
                    className: "logo",
                    children: (0, s.jsx)("img", {
                      src: "/images/logo.svg",
                      alt: "logo",
                    }),
                  }),
                  (0, s.jsxs)("button", {
                    onClick: () => i((e) => !e),
                    className: "hamburger ".concat(e ? "nav-active" : ""),
                    children: [
                      (0, s.jsx)("span", { className: "line-1" }),
                      (0, s.jsx)("span", { className: "line-2" }),
                      (0, s.jsx)("span", { className: "line-3" }),
                    ],
                  }),
                  (0, s.jsx)(layout_SideMenu, { isActive: e }),
                ],
              }),
            })
          );
        };
    },
    2601: function (e, i, t) {
      "use strict";
      t.r(i);
      var s = t(7437),
        a = t(3448),
        n = t(4033),
        r = t(2265);
      i.default = (e) => {
        let { href: i, children: t, ...o } = e,
          { setLoading: l } = (0, a.useLoading)(),
          c = (0, n.useRouter)(),
          h = (0, n.usePathname)();
        return (
          (0, r.useEffect)(() => {
            setTimeout(() => {
              l(!1);
            }, 600);
          }, [h]),
          (0, s.jsx)("a", {
            ...o,
            href: i,
            onClick: (e) => {
              if ((e.preventDefault(), h == i)) return window.location.reload();
              l(!0),
                setTimeout(() => {
                  c.push(i);
                }, 100);
            },
            children: t,
          })
        );
      };
    },
    2994: function (e, i, t) {
      "use strict";
      t.r(i);
      var s = t(7437),
        a = t(3448),
        n = t(2265);
      i.default = () => {
        let { loading: e, setLoading: i } = (0, a.useLoading)();
        return (
          (0, n.useEffect)(() => {
            (async () => {
              await Promise.all([t.e(922), t.e(815)]).then(t.bind(t, 2815)),
                await t.e(310).then(t.bind(t, 9310)),
                i(!1);
            })();
          }, []),
          (0, s.jsx)("div", {
            id: "placeholder-loading",
            style: {
              width: "100vw",
              aspectRatio: 1,
              borderRadius: "50%",
              background: "#90bc56",
              zIndex: e ? 99999 : -1,
              position: "fixed",
              top: "0",
              left: "0",
              scale: e ? 4 : 0,
              zIndex: 999,
              transition: "0.6s ease all",
              pointerEvents: e ? "auto" : "none",
            },
          })
        );
      };
    },
    3448: function (e, i, t) {
      "use strict";
      t.r(i),
        t.d(i, {
          LoadingProvider: function () {
            return LoadingProvider;
          },
          useLoading: function () {
            return useLoading;
          },
        });
      var s = t(7437),
        a = t(2265);
      let n = (0, a.createContext)(),
        LoadingProvider = (e) => {
          let { children: i } = e,
            [t, r] = (0, a.useState)(!0);
          return (0, s.jsx)(n.Provider, {
            value: {
              loading: t,
              setLoading: (e) => {
                r(e);
              },
            },
            children: i,
          });
        },
        useLoading = () => (0, a.useContext)(n);
    },
    2669: function (e, i, t) {
      "use strict";
      t.d(i, {
        m: function () {
          return getSiblings;
        },
      });
      let getSiblings = (e) =>
        Array.from(e.parentNode.childNodes).filter(
          (i) => 1 === i.nodeType && i !== e
        );
    },
    8624: function () {},
    7564: function (e) {
      e.exports = {
        style: {
          fontFamily: "'__Anton_6fce18', '__Anton_Fallback_6fce18'",
          fontWeight: 400,
          fontStyle: "normal",
        },
        className: "__className_6fce18",
        variable: "__variable_6fce18",
      };
    },
    4860: function (e) {
      e.exports = {
        style: {
          fontFamily: "'__Fira_Sans_970793', '__Fira_Sans_Fallback_970793'",
          fontStyle: "normal",
        },
        className: "__className_970793",
        variable: "__variable_970793",
      };
    },
    6691: function (e, i, t) {
      e.exports = t(679);
    },
  },
  function (e) {
    e.O(0, [779, 994, 971, 158, 744], function () {
      return e((e.s = 9380));
    }),
      (_N_E = e.O());
  },
]);

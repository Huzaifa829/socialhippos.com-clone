(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [301],
  {
    7545: function (e, t, s) {
      Promise.resolve().then(s.t.bind(s, 413, 23)),
        Promise.resolve().then(s.t.bind(s, 4192, 23)),
        Promise.resolve().then(s.bind(s, 8099)),
        Promise.resolve().then(s.bind(s, 4918)),
        Promise.resolve().then(s.bind(s, 2601));
    },
    8099: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          default: function () {
            return about_Slider;
          },
        });
      var n = s(7437),
        i = s(2265),
        a = JSON.parse(
          '[{"title":"AFFORDABILITY","desc":"At ShopsKey, we understand the financial constraints that small businesses often face. That\'s why we\'ve crafted our packages with you in mind – affordable, transparent, and designed to eliminate billing shocks and hidden charges.","list":["Cost-Effective","Predictable Pricing","Designed To Scale","No-contracts"]},{"title":"INNOVATION","desc":"Innovation isn\'t just a buzzword; it\'s the core of our DNA. We\'re dedicated to redefining digital excellence for small businesses through cutting-edge strategies and forward-thinking solutions. Your business deserves more than standard services – it deserves innovation that propels it into the future.","list":["Dynamic Strategies","Tech-Forward Approach"]},{"title":"PASSION","desc":"Passion isn\'t just a part of what we do; it\'s the driving force behind every project. We\'re not just here to provide services; we\'re here to see your business succeed and thrive. Your victories are our victories, and that passion is what sets us apart.","list":["More Than a Service","It\'s a Partnership","It\'s a Journey"]},{"title":"EQUAL OPPORTUNITY","desc":"ShopsKey stands for equal opportunity in the digital realm. We believe that every business, regardless of size, should have the chance to soar to new heights. Our commitment to providing equal opportunities is reflected in every strategy we deploy and every partnership we forge.","list":["Inclusive Solutions","Your Success Matters","It\'s our mission"]}]'
        ),
        about_Slider = () => {
          let [e, t] = (0, i.useState)(0);
          console.log(e);
          let handleSlideChange = (e) => {
            t((t) => {
              let s = t + 1;
              return s > e - 1 && (s = 0), s;
            });
          };
          return (0, n.jsxs)("div", {
            className: "container about-slider",
            children: [
              (0, n.jsx)("div", {
                className: "left",
                children: (0, n.jsx)("h1", {
                  className: "primary-heading",
                  children: "OUR VALUES",
                }),
              }),
              (0, n.jsxs)("div", {
                className: "right",
                children: [
                  null == a
                    ? void 0
                    : a.map((t) => {
                        let { title: s, desc: i, list: a } = t;
                        return (0, n.jsxs)(
                          "div",
                          {
                            style: {
                              transform: "translateX(-".concat(100 * e, "%)"),
                            },
                            className: "slide",
                            children: [
                              (0, n.jsx)("h2", {
                                className: "secondary-heading",
                                children: s,
                              }),
                              (0, n.jsx)("p", {
                                className: "primary-text",
                                children: i,
                              }),
                              null == a
                                ? void 0
                                : a.map((e) =>
                                    (0, n.jsx)(
                                      "p",
                                      {
                                        className: "primary-text point",
                                        children: e,
                                      },
                                      e
                                    )
                                  ),
                            ],
                          },
                          s
                        );
                      }),
                  (0, n.jsx)("button", {
                    onClick: () =>
                      handleSlideChange(null == a ? void 0 : a.length),
                    children: (0, n.jsxs)("svg", {
                      width: "70",
                      height: "70",
                      version: "1.0",
                      viewBox: "0 0 30 30",
                      alt: "ShopsKey Australia",
                      xmlns: "http://www.w3.org/2000/svg",
                      zoomAndPan: "magnify",
                      children: [
                        (0, n.jsxs)("defs", {
                          children: [
                            (0, n.jsx)("clipPath", {
                              id: "a",
                              children: (0, n.jsx)("path", {
                                d: "m1 0h28v29h-28z",
                              }),
                            }),
                            (0, n.jsx)("clipPath", {
                              id: "c",
                              children: (0, n.jsx)("path", {
                                d: "m29.043 28.039-27.562 0.99219-1.0156-28.289 27.562-0.99219z",
                              }),
                            }),
                            (0, n.jsx)("clipPath", {
                              id: "b",
                              children: (0, n.jsx)("path", {
                                d: "m29.043 28.039-27.562 0.99219-1.0156-28.289 27.562-0.99219z",
                              }),
                            }),
                          ],
                        }),
                        (0, n.jsx)("g", {
                          "clip-path": "url(#a)",
                          children: (0, n.jsx)("g", {
                            "clip-path": "url(#c)",
                            children: (0, n.jsx)("g", {
                              "clip-path": "url(#b)",
                              children: (0, n.jsx)("path", {
                                d: "m28.484 13.449c0.12109 2.3516-0.38281 4.5781-1.3672 6.7031-0.53125 1.1406-1.2109 2.1836-2.0156 3.1523-1.2461 1.4961-2.7266 2.6992-4.4414 3.6055-1.2461 0.65625-2.5586 1.125-3.9453 1.3633-0.76953 0.13281-1.5508 0.26562-2.3359 0.22266-0.53125-0.027344-1.0625-0.039063-1.5938-0.085938-1.4844-0.12891-2.8789-0.55469-4.2188-1.1758-0.99219-0.46094-1.8984-1.0664-2.75-1.7578-0.55859-0.45703-1.0586-0.97266-1.5312-1.5195-0.13281-0.14844-0.14844-0.33203-0.027344-0.42969 0.15234-0.11719 0.29688-0.082032 0.42578 0.054687 0.25781 0.27344 0.50781 0.55469 0.78125 0.82031 1.5234 1.4805 3.3086 2.5078 5.3555 3.0781 0.79688 0.22266 1.6094 0.36719 2.4414 0.41797 0.43359 0.03125 0.87109 0.058593 1.3047 0.058593 0.46094 0 0.92578-0.066406 1.3867-0.125 0.89453-0.11719 1.7695-0.32031 2.6211-0.62109 1.4453-0.51172 2.7734-1.2344 3.9766-2.1914 0.69531-0.55469 1.3516-1.1523 1.9297-1.8281 1.0703-1.2383 1.9062-2.6172 2.5039-4.1406 0.35547-0.91016 0.61328-1.8477 0.77734-2.8125 0.066406-0.39062 0.097656-0.78125 0.14453-1.1719 0.11328-0.98828 0.089844-1.9766-0.058594-2.9492-0.20703-1.3594-0.58594-2.6758-1.1914-3.9219-0.47656-0.97266-1.0508-1.8789-1.75-2.7031-0.82422-0.97266-1.7695-1.8008-2.8516-2.4805-1.4023-0.88281-2.9141-1.4688-4.5469-1.7578-1.082-0.1875-2.1758-0.26562-3.2656-0.16016-1.9844 0.19141-3.8594 0.76172-5.5898 1.7695-1.125 0.65234-2.1367 1.4453-3.0469 2.3789-1.2852 1.3164-2.2578 2.8281-2.9648 4.5156-0.51172 1.2305-0.83203 2.5117-0.96875 3.8359-0.066406 0.625-0.10156 1.2578-0.074219 1.8867 0.066406 1.4961 0.32422 2.957 0.875 4.3555 0.035156 0.089843 0.074219 0.17578 0.097656 0.26953 0.027344 0.11719 0.015626 0.25391-0.11719 0.28516-0.125 0.03125-0.28516 0.11328-0.37891-0.078125-0.14844-0.30469-0.26172-0.62109-0.35938-0.9375-0.25-0.79688-0.45703-1.6016-0.55078-2.4375-0.097656-0.87109-0.16797-1.75-0.11328-2.625 0.15625-2.5859 0.92188-4.9883 2.3281-7.1719 0.57812-0.90234 1.2461-1.7422 2.0156-2.4883 1.4023-1.375 3.0078-2.4453 4.8398-3.168 0.875-0.34766 1.7773-0.60156 2.6992-0.77734 0.96875-0.18359 1.9531-0.23438 2.9336-0.19922 1.7344 0.066407 3.4062 0.47266 4.9844 1.207 1.043 0.48438 2.0039 1.0938 2.8828 1.832 2.1484 1.8086 3.5625 4.0859 4.3047 6.7852 0.14063 0.50781 0.23047 1.0312 0.32813 1.5508 0.09375 0.51953 0.09375 1.043 0.11719 1.5664z",
                                fill: "#90bc56",
                              }),
                            }),
                          }),
                        }),
                        (0, n.jsx)("path", {
                          className: "arrow-inside",
                          transform: "matrix(.72581 0 0 .72581 8.6532 13.79)",
                          d: "m-0.0011364 0.9993h13.815",
                          fill: "none",
                          stroke: "#dc1d25",
                          "stroke-width": "2",
                        }),
                        (0, n.jsx)("path", {
                          className: "arrow-inside",
                          transform: "matrix(.72581 0 0 .72581 8.6532 13.79)",
                          d: "m14.315-1.9984 3.9988 2.9977-3.9988 3.0031zm0 0",
                          fill: "#dc1d25",
                          stroke: "#dc1d25",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          });
        };
    },
    4918: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          default: function () {
            return shared_ContactForm;
          },
        });
      var n = s(7437);
      s(5231), s(470);
      var i = (0, s(1162).$)("ef0f8f5aa0ec1d300478df5b562a4ce6c5c236eb"),
        a = s(4033),
        r = s(2265),
        o = s(130),
        shared_ContactForm = () => {
          let [e, t] = (0, r.useState)(!1),
            [s, l] = (0, r.useState)(!1),
            [c, d] = (0, r.useState)(null),
            [u, h] = (0, r.useState)(null),
            [m, p] = (0, r.useState)([]),
            g = (0, a.useRouter)();
          function onChange(e) {
            console.log("Captcha value:", e), t(!0);
          }
          let handleCheckboxChange = (e) => {
              let t = e.target.value;
              p((e) => (e.includes(t) ? e.filter((e) => e !== t) : [...e, t]));
            },
            handleForm = async (e) => {
              try {
                let t = document.querySelector(".submit-button");
                (t.textContent = "Loading..."),
                  (t.disabled = !0),
                  (t.style.backgroundColor = "#0f2e40");
                let s = await i({ data: e, selectedServices: m });
                s.success
                  ? (d("Successfully Sent"),
                    setTimeout(() => g.push("/thankyou"), 1e3))
                  : s.error &&
                    h("An Error Occured While Sending Your Message."),
                  (t.textContent = "SUBMIT"),
                  (t.disabled = !1),
                  (t.style.backgroundColor = "#90bc56");
              } catch (e) {
                console.log(e),
                  h("An Error Occured While Sending Your Message."),
                  (submitButton.textContent = "SUBMIT"),
                  (submitButton.disabled = !1),
                  (submitButton.style.backgroundColor = "#90bc56");
              }
            };
          return (0, n.jsxs)("form", {
            id: "sh-form",
            action: handleForm,
            children: [
              (0, n.jsx)("h3", {
                children: "What services are you enquiring about?",
              }),
              (0, n.jsx)("div", {
                className: "services",
                children: [
                  "Social Media Marketing",
                  "Google Ads",
                  "SEO",
                  "Email Marketing",
                  "Shopify Development",
                ].map((e) =>
                  (0, n.jsxs)(
                    "div",
                    {
                      className: "service",
                      children: [
                        (0, n.jsx)("input", {
                          value: e,
                          onChange: handleCheckboxChange,
                          type: "checkbox",
                          name: "services",
                          id: "contact_social-media-marketing",
                        }),
                        (0, n.jsx)("label", {
                          htmlFor: "contact_social-media-marketing",
                          children: e,
                        }),
                      ],
                    },
                    e
                  )
                ),
              }),
              (0, n.jsxs)("div", {
                className: "input-container name",
                children: [
                  (0, n.jsx)("label", {
                    htmlFor: "contact_name",
                    children: "Name*",
                  }),
                  (0, n.jsx)("input", {
                    name: "name",
                    type: "text",
                    id: "contact_name",
                    required: !0,
                  }),
                ],
              }),
              (0, n.jsxs)("div", {
                className: "input-container business-name",
                children: [
                  (0, n.jsx)("label", {
                    htmlFor: "contact_business-name",
                    children: "Business Name",
                  }),
                  (0, n.jsx)("input", {
                    name: "business-name",
                    type: "text",
                    id: "contact_business-name",
                  }),
                ],
              }),
              (0, n.jsxs)("div", {
                className: "input-container contact_phone",
                children: [
                  (0, n.jsx)("label", {
                    htmlFor: "contact_phone",
                    children: "Phone*",
                  }),
                  (0, n.jsx)("input", {
                    name: "phone",
                    type: "tel",
                    id: "contact_phone",
                    required: !0,
                  }),
                ],
              }),
              (0, n.jsxs)("div", {
                className: "input-container contact_email",
                children: [
                  (0, n.jsx)("label", {
                    htmlFor: "contact_email",
                    children: "Email*",
                  }),
                  (0, n.jsx)("input", {
                    name: "email",
                    type: "email",
                    id: "contact_email",
                    required: !0,
                  }),
                ],
              }),
              (0, n.jsxs)("div", {
                className: "input-container contact_message",
                children: [
                  (0, n.jsx)("label", {
                    htmlFor: "contact_message",
                    children: "Message",
                  }),
                  (0, n.jsx)("textarea", {
                    name: "message",
                    id: "contact_message",
                    cols: "30",
                    rows: "10",
                  }),
                ],
              }),
              (0, n.jsx)(o.Z, {
                sitekey: "6LcvLTcpAAAAAFdqlBhCpBcVs56liXKL5dX83bSc",
                onChange: onChange,
                required: !0,
              }),
              (0, n.jsx)("button", {
                type: "submit",
                className: "primary-button submit-button",
                disabled: !e,
                children: "SUBMIT",
              }),
              c &&
                (0, n.jsx)("span", {
                  style: { color: "green" },
                  className: "text-primary",
                  children:
                    "We have recieved your message and we will get back to you shortly",
                }),
              u &&
                (0, n.jsx)("span", {
                  className: "text-red text-primary",
                  children:
                    "An error occured while sending your message. Give it one more shot.",
                }),
            ],
          });
        };
    },
    2601: function (e, t, s) {
      "use strict";
      s.r(t);
      var n = s(7437),
        i = s(3448),
        a = s(4033),
        r = s(2265);
      t.default = (e) => {
        let { href: t, children: s, ...o } = e,
          { setLoading: l } = (0, i.useLoading)(),
          c = (0, a.useRouter)(),
          d = (0, a.usePathname)();
        return (
          (0, r.useEffect)(() => {
            setTimeout(() => {
              l(!1);
            }, 600);
          }, [d]),
          (0, n.jsx)("a", {
            ...o,
            href: t,
            onClick: (e) => {
              if ((e.preventDefault(), d == t)) return window.location.reload();
              l(!0),
                setTimeout(() => {
                  c.push(t);
                }, 100);
            },
            children: s,
          })
        );
      };
    },
    3448: function (e, t, s) {
      "use strict";
      s.r(t),
        s.d(t, {
          LoadingProvider: function () {
            return LoadingProvider;
          },
          useLoading: function () {
            return useLoading;
          },
        });
      var n = s(7437),
        i = s(2265);
      let a = (0, i.createContext)(),
        LoadingProvider = (e) => {
          let { children: t } = e,
            [s, r] = (0, i.useState)(!0);
          return (0, n.jsx)(a.Provider, {
            value: {
              loading: s,
              setLoading: (e) => {
                r(e);
              },
            },
            children: t,
          });
        },
        useLoading = () => (0, i.useContext)(a);
    },
    4192: function () {},
  },
  function (e) {
    e.O(0, [779, 869, 971, 158, 744], function () {
      return e((e.s = 7545));
    }),
      (_N_E = e.O());
  },
]);

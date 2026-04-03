(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [704],
  {
    3730: function (e, s, a) {
      Promise.resolve().then(a.t.bind(a, 413, 23)),
        Promise.resolve().then(a.t.bind(a, 6221, 23)),
        Promise.resolve().then(a.bind(a, 2601)),
        Promise.resolve().then(a.bind(a, 1762)),
        Promise.resolve().then(a.bind(a, 109));
    },
    2601: function (e, s, a) {
      "use strict";
      a.r(s);
      var n = a(7437),
        r = a(3448),
        t = a(4033),
        i = a(2265);
      s.default = (e) => {
        let { href: s, children: a, ...c } = e,
          { setLoading: l } = (0, r.useLoading)(),
          o = (0, t.useRouter)(),
          d = (0, t.usePathname)();
        return (
          (0, i.useEffect)(() => {
            setTimeout(() => {
              l(!1);
            }, 600);
          }, [d]),
          (0, n.jsx)("a", {
            ...c,
            href: s,
            onClick: (e) => {
              if ((e.preventDefault(), d == s)) return window.location.reload();
              l(!0),
                setTimeout(() => {
                  o.push(s);
                }, 100);
            },
            children: a,
          })
        );
      };
    },
    1762: function (e, s, a) {
      "use strict";
      a.r(s);
      var n = a(7437),
        r = a(2265),
        t = a(2601),
        i = a(2173);
      function PackageCard(e) {
        let s,
          a,
          { price: r, inclusions: i, title: c, currencyCode: l } = e;
        switch (l) {
          case "GBP":
            (s = "\xa3"), (a = r.GBP);
            break;
          case "PKR":
            (s = "Rs"), (a = r.PKR);
            break;
          case "AED":
            (s = "AED"), (a = r.AED);
            break;
          default:
            (s = "$"), (a = r.default);
        }
        return (0, n.jsxs)("div", {
          className: "package-container",
          children: [
            (0, n.jsxs)("div", {
              className: "top",
              children: [
                (0, n.jsx)("h3", { children: c }),
                (0, n.jsx)("span", {
                  children: "One request at a time. Pause or cancel anytime",
                }),
                (0, n.jsxs)("h3", {
                  className: "price z",
                  children: [s, " ", a, "/m"],
                }),
                (0, n.jsx)("span", {
                  className: "price-line",
                  children: "Pause or cancel anytime",
                }),
                (0, n.jsx)(t.default, {
                  className: "get-started",
                  href: "/contact",
                  children: "GET STARTED",
                }),
                (0, n.jsx)("a", {
                  target: "_blank",
                  rel: "noopener noreferrer",
                  href: "https://calendly.com/social-hippos/30min",
                  children: "Book a call",
                }),
              ],
            }),
            (0, n.jsxs)("div", {
              className: "bottom",
              children: [
                (0, n.jsx)("h5", { children: "INCLUSIONS" }),
                (0, n.jsx)("div", {
                  className: "perks",
                  children:
                    null == i
                      ? void 0
                      : i.map((e) => {
                          let { title: s, desc: a } = e;
                          return (0, n.jsxs)(
                            "div",
                            {
                              className: "perk",
                              children: [
                                (0, n.jsx)("span", {
                                  className: "title",
                                  children: s,
                                }),
                                (0, n.jsx)("span", {
                                  className: "desc",
                                  children: a,
                                }),
                              ],
                            },
                            s
                          );
                        }),
                }),
              ],
            }),
          ],
        });
      }
      s.default = (e) => {
        let { essential: s, advanced: a } = e,
          [t, c] = (0, r.useState)(null);
        return (
          (0, r.useEffect)(() => {
            let fetchCurrencyData = async () => {
              try {
                let e = await i.Z.get(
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
                c(e.data.currency.code), console.log(e.data);
              } catch (e) {
                console.error(e);
              }
            };
            fetchCurrencyData();
          }, []),
          (0, n.jsxs)("div", {
            className: "container pricing",
            children: [
              (0, n.jsx)(PackageCard, {
                title: "ESSENTIAL",
                currencyCode: t,
                ...s,
              }),
              (0, n.jsx)(PackageCard, {
                title: "ADVANCED",
                currencyCode: t,
                ...a,
              }),
              (0, n.jsxs)("div", {
                className: "right",
                children: [
                  (0, n.jsxs)("div", {
                    className: "top",
                    children: [
                      (0, n.jsx)("h3", { children: "BOOK A CALL" }),
                      (0, n.jsx)("p", {
                        children:
                          "Learn more about how ShopsKey works and how it can help you.",
                      }),
                      (0, n.jsx)("a", {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        href: "https://calendly.com/social-hippos/30min",
                        children: "Book a call",
                      }),
                      (0, n.jsx)("div", {
                        className: "img",
                        children: (0, n.jsx)("img", {
                          src: "/images/solutions/pricing-1.svg",
                          alt: "pricing",
                        }),
                      }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className: "bottom",
                    children: [
                      (0, n.jsx)("h3", { children: "REFERRAL PROGRAM" }),
                      (0, n.jsx)("p", {
                        children:
                          "Earn 10% monthly recurring commissions for each referral",
                      }),
                      (0, n.jsx)("a", {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        href: "https://calendly.com/social-hippos/30min",
                        children: "Join now",
                      }),
                      (0, n.jsx)("div", {
                        className: "img",
                        children: (0, n.jsx)("img", {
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
    109: function (e, s, a) {
      "use strict";
      a.r(s),
        a.d(s, {
          default: function () {
            return solutions_Form;
          },
        });
      var n = a(7437);
      a(5231), a(470);
      var r = (0, a(1162).$)("766a1b1b0dd11e4ce3cf8161bd4531fec6d60857"),
        t = a(4033),
        i = a(2265),
        c = a(130),
        solutions_Form = (e) => {
          let { title: s, perks: a, background: l } = e,
            [o, d] = (0, i.useState)(!1),
            [u, h] = (0, i.useState)(null),
            [m, p] = (0, i.useState)(null),
            x = (0, t.usePathname)(),
            g = x.slice(1).replace(/-/g, " ").toUpperCase(),
            j = (0, t.useRouter)(),
            handleForm = async (e) => {
              try {
                let s = document.querySelector(".submit-button");
                (s.textContent = "Loading..."),
                  (s.disabled = !0),
                  (s.style.backgroundColor = "#0f2e40");
                let a = await r({ data: e, selectedServices: [g] });
                a.success
                  ? (h("Successfully Sent"),
                    setTimeout(() => j.push("/thankyou"), 1e3))
                  : a.error &&
                    p("An Error Occured While Sending Your Message."),
                  (s.textContent = "GET IN TOUCH"),
                  (s.disabled = !1),
                  (s.style.backgroundColor = "#90bc56");
              } catch (e) {
                console.log(e),
                  p("An Error Occured While Sending Your Message."),
                  (submitButton.textContent = "GET IN TOUCH"),
                  (submitButton.disabled = !1),
                  (submitButton.style.backgroundColor = "#90bc56");
              }
            };
          function onChange(e) {
            console.log("Captcha value:", e), d(!0);
          }
          return (0, n.jsxs)("div", {
            className: "form",
            children: [
              (0, n.jsx)("img", { className: "overlay-img", src: l, alt: s }),
              (0, n.jsxs)("div", {
                className: "container form-wrapper",
                children: [
                  (0, n.jsxs)("div", {
                    className: "left",
                    children: [
                      (0, n.jsx)("h1", {
                        className: "secondary-heading",
                        children: s,
                      }),
                      (0, n.jsx)("div", {
                        className: "perks",
                        children:
                          null == a
                            ? void 0
                            : a.map((e, s) =>
                                (0, n.jsxs)(
                                  "div",
                                  {
                                    className: "perk",
                                    children: [
                                      (0, n.jsx)("img", {
                                        src: "/images/icons/gagalin-".concat(
                                          s + 1,
                                          ".svg"
                                        ),
                                        alt: "Icon ".concat(s + 1),
                                      }),
                                      (0, n.jsx)("span", {
                                        className: "primary-text",
                                        children: e,
                                      }),
                                    ],
                                  },
                                  e
                                )
                              ),
                      }),
                    ],
                  }),
                  (0, n.jsx)("div", {
                    className: "right",
                    children: (0, n.jsxs)("form", {
                      id: "sh-form",
                      action: handleForm,
                      children: [
                        (0, n.jsxs)("div", {
                          className: "input-container",
                          children: [
                            (0, n.jsx)("label", {
                              htmlFor: "",
                              children: "Name*",
                            }),
                            (0, n.jsx)("input", {
                              name: "name",
                              type: "text",
                              required: !0,
                            }),
                          ],
                        }),
                        (0, n.jsxs)("div", {
                          className: "input-container",
                          children: [
                            (0, n.jsx)("label", {
                              htmlFor: "",
                              children: "Business Name",
                            }),
                            (0, n.jsx)("input", {
                              name: "business-name",
                              type: "text",
                            }),
                          ],
                        }),
                        (0, n.jsxs)("div", {
                          className: "input-container",
                          children: [
                            (0, n.jsx)("label", {
                              htmlFor: "",
                              children: "Phone*",
                            }),
                            (0, n.jsx)("input", {
                              name: "phone",
                              type: "tel",
                              required: !0,
                            }),
                          ],
                        }),
                        (0, n.jsxs)("div", {
                          className: "input-container",
                          children: [
                            (0, n.jsx)("label", {
                              htmlFor: "",
                              children: "Email*",
                            }),
                            (0, n.jsx)("input", {
                              name: "email",
                              type: "email",
                              required: !0,
                            }),
                          ],
                        }),
                        (0, n.jsxs)("div", {
                          className: "input-container",
                          children: [
                            (0, n.jsx)("label", {
                              htmlFor: "",
                              children: "Message",
                            }),
                            (0, n.jsx)("textarea", { name: "message" }),
                          ],
                        }),
                        (0, n.jsx)(c.Z, {
                          sitekey: "6LcvLTcpAAAAAFdqlBhCpBcVs56liXKL5dX83bSc",
                          onChange: onChange,
                          required: !0,
                        }),
                        (0, n.jsx)("button", {
                          type: "submit",
                          className: "submit-button",
                          disabled: !o,
                          children: "GET IN TOUCH",
                        }),
                        u &&
                          (0, n.jsx)("span", {
                            style: { color: "green" },
                            className: "text-primary",
                            children:
                              "We have recieved your message and we will get back to you shortly",
                          }),
                        m &&
                          (0, n.jsx)("span", {
                            className: "text-red text-primary",
                            children:
                              "An error occured while sending your message. Give it one more shot.",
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
    3448: function (e, s, a) {
      "use strict";
      a.r(s),
        a.d(s, {
          LoadingProvider: function () {
            return LoadingProvider;
          },
          useLoading: function () {
            return useLoading;
          },
        });
      var n = a(7437),
        r = a(2265);
      let t = (0, r.createContext)(),
        LoadingProvider = (e) => {
          let { children: s } = e,
            [a, i] = (0, r.useState)(!0);
          return (0, n.jsx)(t.Provider, {
            value: {
              loading: a,
              setLoading: (e) => {
                i(e);
              },
            },
            children: s,
          });
        },
        useLoading = () => (0, r.useContext)(t);
    },
    6221: function () {},
  },
  function (e) {
    e.O(0, [779, 869, 173, 971, 158, 744], function () {
      return e((e.s = 3730));
    }),
      (_N_E = e.O());
  },
]);

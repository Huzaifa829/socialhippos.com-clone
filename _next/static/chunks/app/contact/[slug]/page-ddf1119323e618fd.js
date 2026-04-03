(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [302],
  {
    8550: function (e, t, n) {
      Promise.resolve().then(n.t.bind(n, 413, 23)),
        Promise.resolve().then(n.t.bind(n, 4310, 23)),
        Promise.resolve().then(n.bind(n, 4918));
    },
    4918: function (e, t, n) {
      "use strict";
      n.r(t),
        n.d(t, {
          default: function () {
            return shared_ContactForm;
          },
        });
      var s = n(7437);
      n(5231), n(470);
      var a = (0, n(1162).$)("ef0f8f5aa0ec1d300478df5b562a4ce6c5c236eb"),
        i = n(4033),
        c = n(2265),
        o = n(130),
        shared_ContactForm = () => {
          let [e, t] = (0, c.useState)(!1),
            [n, r] = (0, c.useState)(!1),
            [l, u] = (0, c.useState)(null),
            [d, m] = (0, c.useState)(null),
            [h, b] = (0, c.useState)([]),
            x = (0, i.useRouter)();
          function onChange(e) {
            console.log("Captcha value:", e), t(!0);
          }
          let handleCheckboxChange = (e) => {
              let t = e.target.value;
              b((e) => (e.includes(t) ? e.filter((e) => e !== t) : [...e, t]));
            },
            handleForm = async (e) => {
              try {
                let t = document.querySelector(".submit-button");
                (t.textContent = "Loading..."),
                  (t.disabled = !0),
                  (t.style.backgroundColor = "#0f2e40");
                let n = await a({ data: e, selectedServices: h });
                n.success
                  ? (u("Successfully Sent"),
                    setTimeout(() => x.push("/thankyou"), 1e3))
                  : n.error &&
                    m("An Error Occured While Sending Your Message."),
                  (t.textContent = "SUBMIT"),
                  (t.disabled = !1),
                  (t.style.backgroundColor = "#90bc56");
              } catch (e) {
                console.log(e),
                  m("An Error Occured While Sending Your Message."),
                  (submitButton.textContent = "SUBMIT"),
                  (submitButton.disabled = !1),
                  (submitButton.style.backgroundColor = "#90bc56");
              }
            };
          return (0, s.jsxs)("form", {
            id: "sh-form",
            action: handleForm,
            children: [
              (0, s.jsx)("h3", {
                children: "What services are you enquiring about?",
              }),
              (0, s.jsx)("div", {
                className: "services",
                children: [
                  "Social Media Marketing",
                  "Google Ads",
                  "SEO",
                  "Email Marketing",
                  "Shopify Development",
                ].map((e) =>
                  (0, s.jsxs)(
                    "div",
                    {
                      className: "service",
                      children: [
                        (0, s.jsx)("input", {
                          value: e,
                          onChange: handleCheckboxChange,
                          type: "checkbox",
                          name: "services",
                          id: "contact_social-media-marketing",
                        }),
                        (0, s.jsx)("label", {
                          htmlFor: "contact_social-media-marketing",
                          children: e,
                        }),
                      ],
                    },
                    e
                  )
                ),
              }),
              (0, s.jsxs)("div", {
                className: "input-container name",
                children: [
                  (0, s.jsx)("label", {
                    htmlFor: "contact_name",
                    children: "Name*",
                  }),
                  (0, s.jsx)("input", {
                    name: "name",
                    type: "text",
                    id: "contact_name",
                    required: !0,
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "input-container business-name",
                children: [
                  (0, s.jsx)("label", {
                    htmlFor: "contact_business-name",
                    children: "Business Name",
                  }),
                  (0, s.jsx)("input", {
                    name: "business-name",
                    type: "text",
                    id: "contact_business-name",
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "input-container contact_phone",
                children: [
                  (0, s.jsx)("label", {
                    htmlFor: "contact_phone",
                    children: "Phone*",
                  }),
                  (0, s.jsx)("input", {
                    name: "phone",
                    type: "tel",
                    id: "contact_phone",
                    required: !0,
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "input-container contact_email",
                children: [
                  (0, s.jsx)("label", {
                    htmlFor: "contact_email",
                    children: "Email*",
                  }),
                  (0, s.jsx)("input", {
                    name: "email",
                    type: "email",
                    id: "contact_email",
                    required: !0,
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "input-container contact_message",
                children: [
                  (0, s.jsx)("label", {
                    htmlFor: "contact_message",
                    children: "Message",
                  }),
                  (0, s.jsx)("textarea", {
                    name: "message",
                    id: "contact_message",
                    cols: "30",
                    rows: "10",
                  }),
                ],
              }),
              (0, s.jsx)(o.Z, {
                sitekey: "6LcvLTcpAAAAAFdqlBhCpBcVs56liXKL5dX83bSc",
                onChange: onChange,
                required: !0,
              }),
              (0, s.jsx)("button", {
                type: "submit",
                className: "primary-button submit-button",
                disabled: !e,
                children: "SUBMIT",
              }),
              l &&
                (0, s.jsx)("span", {
                  style: { color: "green" },
                  className: "text-primary",
                  children:
                    "We have recieved your message and we will get back to you shortly",
                }),
              d &&
                (0, s.jsx)("span", {
                  className: "text-red text-primary",
                  children:
                    "An error occured while sending your message. Give it one more shot.",
                }),
            ],
          });
        };
    },
    4310: function () {},
  },
  function (e) {
    e.O(0, [779, 869, 971, 158, 744], function () {
      return e((e.s = 8550));
    }),
      (_N_E = e.O());
  },
]);

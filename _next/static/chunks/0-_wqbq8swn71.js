(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  75254,
  64659,
  (e) => {
    "use strict";
    var t = e.i(71645);
    let s = (...e) =>
        e
          .filter((e, t, s) => !!e && "" !== e.trim() && s.indexOf(e) === t)
          .join(" ")
          .trim(),
      r = (e) => {
        let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, s) =>
          s ? s.toUpperCase() : t.toLowerCase(),
        );
        return t.charAt(0).toUpperCase() + t.slice(1);
      };
    var n = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    let i = (0, t.createContext)({}),
      a = (0, t.forwardRef)(
        (
          {
            color: e,
            size: r,
            strokeWidth: a,
            absoluteStrokeWidth: l,
            className: o = "",
            children: c,
            iconNode: d,
            ...u
          },
          h,
        ) => {
          let {
              size: x = 24,
              strokeWidth: p = 2,
              absoluteStrokeWidth: m = !1,
              color: f = "currentColor",
              className: b = "",
            } = (0, t.useContext)(i) ?? {},
            v = (l ?? m) ? (24 * Number(a ?? p)) / Number(r ?? x) : (a ?? p);
          return (0, t.createElement)(
            "svg",
            {
              ref: h,
              ...n,
              width: r ?? x ?? n.width,
              height: r ?? x ?? n.height,
              stroke: e ?? f,
              strokeWidth: v,
              className: s("lucide", b, o),
              ...(!c &&
                !((e) => {
                  for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t)
                      return !0;
                  return !1;
                })(u) && { "aria-hidden": "true" }),
              ...u,
            },
            [
              ...d.map(([e, s]) => (0, t.createElement)(e, s)),
              ...(Array.isArray(c) ? c : [c]),
            ],
          );
        },
      ),
      l = (e, n) => {
        let i = (0, t.forwardRef)(({ className: i, ...l }, o) =>
          (0, t.createElement)(a, {
            ref: o,
            iconNode: n,
            className: s(
              `lucide-${r(e)
                .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                .toLowerCase()}`,
              `lucide-${e}`,
              i,
            ),
            ...l,
          }),
        );
        return ((i.displayName = r(e)), i);
      };
    e.s(["default", 0, l], 75254);
    let o = l("chevron-down", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
    e.s(["ChevronDown", 0, o], 64659);
  },
  93983,
  (e) => {
    "use strict";
    var t = e.i(43476),
      s = e.i(71645),
      r = e.i(57688),
      n = e.i(75254);
    let i = (0, n.default)("twitter", [
        [
          "path",
          {
            d: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z",
            key: "twitter-bird",
            fill: "currentColor",
            stroke: "none",
          },
        ],
      ]),
      a = (0, n.default)("telegram", [
        [
          "path",
          {
            d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.21.14.27-.01.06.01.24 0 .38z",
            key: "telegram",
            fill: "currentColor",
            stroke: "none",
          },
        ],
      ]);
    var l = e.i(64659);
    let o = (0, n.default)("copy", [
        [
          "rect",
          {
            width: "14",
            height: "14",
            x: "8",
            y: "8",
            rx: "2",
            ry: "2",
            key: "17jyea",
          },
        ],
        [
          "path",
          {
            d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            key: "zix9uf",
          },
        ],
      ]),
      c = (0, n.default)("check", [
        ["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }],
      ]);
    var d = e.i(70051);
    let u = [
        { label: "HOME", href: "#" },
        {
          label: "PUMP.FUN",
          href: "https://pump.fun/coin/Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pump",
          target: "_blank",
        },
      ],
      h = "Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pump";
    e.s(
      [
        "default",
        0,
        function () {
          let [e, n] = (0, s.useState)(!1),
            [x, p] = (0, s.useState)(!1),
            [m, f] = (0, s.useState)(!1),
            [b, v] = (0, s.useState)(!1),
            g = (0, s.useCallback)(() => {
              (navigator.clipboard.writeText(h),
                p(!0),
                setTimeout(() => p(!1), 2e3));
            }, []);
          return (
            (0, s.useEffect)(() => {
              let e = setInterval(() => {
                f((e) => !e);
              }, 3e3);
              return () => clearInterval(e);
            }, []),
            (0, s.useEffect)(() => {
              let e = () => n(window.scrollY > 10);
              return (
                window.addEventListener("scroll", e, { passive: !0 }),
                () => window.removeEventListener("scroll", e)
              );
            }, []),
            (0, t.jsxs)("header", {
              className: `fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${e ? "bg-nf-bg/95 backdrop-blur-sm" : "bg-transparent"}`,
              children: [
                !e &&
                  (0, t.jsx)("div", {
                    className:
                      "absolute inset-0 h-[200px] bg-gradient-to-b from-black via-black/50 to-transparent pointer-events-none",
                  }),
                (0, t.jsxs)("div", {
                  className:
                    "relative flex items-center justify-between h-[56px] sm:h-[68px] px-4 sm:px-[58px]",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-[45px]",
                      children: [
                        (0, t.jsx)(d.default, {}),
                        (0, t.jsxs)("nav", {
                          className: "hidden lg:flex items-center gap-[20px]",
                          children: [
                            u.map((e, s) =>
                              (0, t.jsx)(
                                "a",
                                {
                                  href: e.href,
                                  target: "target" in e ? e.target : void 0,
                                  rel:
                                    "target" in e
                                      ? "noopener noreferrer"
                                      : void 0,
                                  className: `text-[14px] transition-colors hover:text-nf-grey-7 ${0 === s ? "font-medium text-white" : "font-normal text-nf-grey-8"}`,
                                  children: e.label,
                                },
                                e.label,
                              ),
                            ),
                            (0, t.jsxs)("button", {
                              onClick: g,
                              onMouseEnter: () => v(!0),
                              onMouseLeave: () => v(!1),
                              className: `group/ca flex items-center gap-[6px] text-[14px] font-normal transition-all duration-300 rounded-full px-3 py-1 ${x ? "bg-green-500/20 text-green-400 scale-105" : b ? "bg-white/10 text-white scale-105" : "text-nf-grey-8 hover:text-white"}`,
                              children: [
                                x
                                  ? (0, t.jsx)(c, {
                                      size: 14,
                                      className:
                                        "animate-[fadeIn_0.2s_ease-out]",
                                    })
                                  : (0, t.jsx)(o, {
                                      size: 14,
                                      className:
                                        "group-hover/ca:rotate-[-8deg] transition-transform duration-200",
                                    }),
                                (0, t.jsx)("span", {
                                  className:
                                    "transition-all duration-300 overflow-hidden whitespace-nowrap",
                                  style: { maxWidth: x ? 70 : b ? 320 : 70 },
                                  children: x
                                    ? "COPIED!"
                                    : b
                                      ? h
                                      : m
                                        ? "Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pump"
                                        : "COPY CA",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-[15px]",
                      children: [
                        (0, t.jsx)("a", {
                            href:"https://x.com/ZazuTheCatSol",
                          className:
                            "text-white hover:text-nf-grey-7 transition-colors",
                          children: (0, t.jsx)(i, { size: 20, strokeWidth: 2 }),
                        }),
                        (0, t.jsxs)("button", {
                          className: "flex items-center gap-[6px] group",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "w-[32px] h-[32px] rounded-[4px] overflow-hidden",
                              children: (0, t.jsx)(r.default, {
                                src: "/avatar.jpg",
                                alt: "Profile",
                                width: 32,
                                height: 32,
                                className: "w-full h-full object-cover",
                              }),
                            }),
                            (0, t.jsx)(l.ChevronDown, {
                              size: 16,
                              className:
                                "text-white transition-transform group-hover:rotate-180",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          );
        },
      ],
      93983,
    );
  },
  16015,
  (e, t, s) => {},
  98547,
  (e, t, s) => {
    var r = e.i(47167);
    e.r(16015);
    var n = e.r(71645),
      i = n && "object" == typeof n && "default" in n ? n : { default: n },
      a = void 0 !== r.default && r.default.env && !0,
      l = function (e) {
        return "[object String]" === Object.prototype.toString.call(e);
      },
      o = (function () {
        function e(e) {
          var t = void 0 === e ? {} : e,
            s = t.name,
            r = void 0 === s ? "stylesheet" : s,
            n = t.optimizeForSpeed,
            i = void 0 === n ? a : n;
          (c(l(r), "`name` must be a string"),
            (this._name = r),
            (this._deletedRulePlaceholder = "#" + r + "-deleted-rule____{}"),
            c("boolean" == typeof i, "`optimizeForSpeed` must be a boolean"),
            (this._optimizeForSpeed = i),
            (this._serverSheet = void 0),
            (this._tags = []),
            (this._injected = !1),
            (this._rulesCount = 0));
          var o =
            "u" > typeof window &&
            document.querySelector('meta[property="csp-nonce"]');
          this._nonce = o ? o.getAttribute("content") : null;
        }
        var t,
          s = e.prototype;
        return (
          (s.setOptimizeForSpeed = function (e) {
            (c(
              "boolean" == typeof e,
              "`setOptimizeForSpeed` accepts a boolean",
            ),
              c(
                0 === this._rulesCount,
                "optimizeForSpeed cannot be when rules have already been inserted",
              ),
              this.flush(),
              (this._optimizeForSpeed = e),
              this.inject());
          }),
          (s.isOptimizeForSpeed = function () {
            return this._optimizeForSpeed;
          }),
          (s.inject = function () {
            var e = this;
            if (
              (c(!this._injected, "sheet already injected"),
              (this._injected = !0),
              "u" > typeof window && this._optimizeForSpeed)
            ) {
              ((this._tags[0] = this.makeStyleTag(this._name)),
                (this._optimizeForSpeed = "insertRule" in this.getSheet()),
                this._optimizeForSpeed ||
                  (a ||
                    console.warn(
                      "StyleSheet: optimizeForSpeed mode not supported falling back to standard mode.",
                    ),
                  this.flush(),
                  (this._injected = !0)));
              return;
            }
            this._serverSheet = {
              cssRules: [],
              insertRule: function (t, s) {
                return (
                  "number" == typeof s
                    ? (e._serverSheet.cssRules[s] = { cssText: t })
                    : e._serverSheet.cssRules.push({ cssText: t }),
                  s
                );
              },
              deleteRule: function (t) {
                e._serverSheet.cssRules[t] = null;
              },
            };
          }),
          (s.getSheetForTag = function (e) {
            if (e.sheet) return e.sheet;
            for (var t = 0; t < document.styleSheets.length; t++)
              if (document.styleSheets[t].ownerNode === e)
                return document.styleSheets[t];
          }),
          (s.getSheet = function () {
            return this.getSheetForTag(this._tags[this._tags.length - 1]);
          }),
          (s.insertRule = function (e, t) {
            if (
              (c(l(e), "`insertRule` accepts only strings"),
              "u" < typeof window)
            )
              return (
                "number" != typeof t && (t = this._serverSheet.cssRules.length),
                this._serverSheet.insertRule(e, t),
                this._rulesCount++
              );
            if (this._optimizeForSpeed) {
              var s = this.getSheet();
              "number" != typeof t && (t = s.cssRules.length);
              try {
                s.insertRule(e, t);
              } catch (t) {
                return (
                  a ||
                    console.warn(
                      "StyleSheet: illegal rule: \n\n" +
                        e +
                        "\n\nSee https://stackoverflow.com/q/20007992 for more info",
                    ),
                  -1
                );
              }
            } else {
              var r = this._tags[t];
              this._tags.push(this.makeStyleTag(this._name, e, r));
            }
            return this._rulesCount++;
          }),
          (s.replaceRule = function (e, t) {
            if (this._optimizeForSpeed || "u" < typeof window) {
              var s = "u" > typeof window ? this.getSheet() : this._serverSheet;
              if (
                (t.trim() || (t = this._deletedRulePlaceholder), !s.cssRules[e])
              )
                return e;
              s.deleteRule(e);
              try {
                s.insertRule(t, e);
              } catch (r) {
                (a ||
                  console.warn(
                    "StyleSheet: illegal rule: \n\n" +
                      t +
                      "\n\nSee https://stackoverflow.com/q/20007992 for more info",
                  ),
                  s.insertRule(this._deletedRulePlaceholder, e));
              }
            } else {
              var r = this._tags[e];
              (c(r, "old rule at index `" + e + "` not found"),
                (r.textContent = t));
            }
            return e;
          }),
          (s.deleteRule = function (e) {
            if ("u" < typeof window)
              return void this._serverSheet.deleteRule(e);
            if (this._optimizeForSpeed) this.replaceRule(e, "");
            else {
              var t = this._tags[e];
              (c(t, "rule at index `" + e + "` not found"),
                t.parentNode.removeChild(t),
                (this._tags[e] = null));
            }
          }),
          (s.flush = function () {
            ((this._injected = !1),
              (this._rulesCount = 0),
              "u" > typeof window
                ? (this._tags.forEach(function (e) {
                    return e && e.parentNode.removeChild(e);
                  }),
                  (this._tags = []))
                : (this._serverSheet.cssRules = []));
          }),
          (s.cssRules = function () {
            var e = this;
            return "u" < typeof window
              ? this._serverSheet.cssRules
              : this._tags.reduce(function (t, s) {
                  return (
                    s
                      ? (t = t.concat(
                          Array.prototype.map.call(
                            e.getSheetForTag(s).cssRules,
                            function (t) {
                              return t.cssText === e._deletedRulePlaceholder
                                ? null
                                : t;
                            },
                          ),
                        ))
                      : t.push(null),
                    t
                  );
                }, []);
          }),
          (s.makeStyleTag = function (e, t, s) {
            t &&
              c(l(t), "makeStyleTag accepts only strings as second parameter");
            var r = document.createElement("style");
            (this._nonce && r.setAttribute("nonce", this._nonce),
              (r.type = "text/css"),
              r.setAttribute("data-" + e, ""),
              t && r.appendChild(document.createTextNode(t)));
            var n = document.head || document.getElementsByTagName("head")[0];
            return (s ? n.insertBefore(r, s) : n.appendChild(r), r);
          }),
          (t = [
            {
              key: "length",
              get: function () {
                return this._rulesCount;
              },
            },
          ]),
          (function (e, t) {
            for (var s = 0; s < t.length; s++) {
              var r = t[s];
              ((r.enumerable = r.enumerable || !1),
                (r.configurable = !0),
                "value" in r && (r.writable = !0),
                Object.defineProperty(e, r.key, r));
            }
          })(e.prototype, t),
          e
        );
      })();
    function c(e, t) {
      if (!e) throw Error("StyleSheet: " + t + ".");
    }
    var d = function (e) {
        for (var t = 5381, s = e.length; s; ) t = (33 * t) ^ e.charCodeAt(--s);
        return t >>> 0;
      },
      u = {};
    function h(e, t) {
      if (!t) return "jsx-" + e;
      var s = String(t),
        r = e + s;
      return (u[r] || (u[r] = "jsx-" + d(e + "-" + s)), u[r]);
    }
    function x(e, t) {
      "u" < typeof window && (t = t.replace(/\/style/gi, "\\/style"));
      var s = e + t;
      return (
        u[s] || (u[s] = t.replace(/__jsx-style-dynamic-selector/g, e)),
        u[s]
      );
    }
    var p = (function () {
        function e(e) {
          var t = void 0 === e ? {} : e,
            s = t.styleSheet,
            r = void 0 === s ? null : s,
            n = t.optimizeForSpeed,
            i = void 0 !== n && n;
          ((this._sheet =
            r || new o({ name: "styled-jsx", optimizeForSpeed: i })),
            this._sheet.inject(),
            r &&
              "boolean" == typeof i &&
              (this._sheet.setOptimizeForSpeed(i),
              (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
            (this._fromServer = void 0),
            (this._indices = {}),
            (this._instancesCounts = {}));
        }
        var t = e.prototype;
        return (
          (t.add = function (e) {
            var t = this;
            (void 0 === this._optimizeForSpeed &&
              ((this._optimizeForSpeed = Array.isArray(e.children)),
              this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),
              (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
              "u" > typeof window &&
                !this._fromServer &&
                ((this._fromServer = this.selectFromServer()),
                (this._instancesCounts = Object.keys(this._fromServer).reduce(
                  function (e, t) {
                    return ((e[t] = 0), e);
                  },
                  {},
                ))));
            var s = this.getIdAndRules(e),
              r = s.styleId,
              n = s.rules;
            if (r in this._instancesCounts) {
              this._instancesCounts[r] += 1;
              return;
            }
            var i = n
              .map(function (e) {
                return t._sheet.insertRule(e);
              })
              .filter(function (e) {
                return -1 !== e;
              });
            ((this._indices[r] = i), (this._instancesCounts[r] = 1));
          }),
          (t.remove = function (e) {
            var t = this,
              s = this.getIdAndRules(e).styleId;
            if (
              ((function (e, t) {
                if (!e) throw Error("StyleSheetRegistry: " + t + ".");
              })(s in this._instancesCounts, "styleId: `" + s + "` not found"),
              (this._instancesCounts[s] -= 1),
              this._instancesCounts[s] < 1)
            ) {
              var r = this._fromServer && this._fromServer[s];
              (r
                ? (r.parentNode.removeChild(r), delete this._fromServer[s])
                : (this._indices[s].forEach(function (e) {
                    return t._sheet.deleteRule(e);
                  }),
                  delete this._indices[s]),
                delete this._instancesCounts[s]);
            }
          }),
          (t.update = function (e, t) {
            (this.add(t), this.remove(e));
          }),
          (t.flush = function () {
            (this._sheet.flush(),
              this._sheet.inject(),
              (this._fromServer = void 0),
              (this._indices = {}),
              (this._instancesCounts = {}));
          }),
          (t.cssRules = function () {
            var e = this,
              t = this._fromServer
                ? Object.keys(this._fromServer).map(function (t) {
                    return [t, e._fromServer[t]];
                  })
                : [],
              s = this._sheet.cssRules();
            return t.concat(
              Object.keys(this._indices)
                .map(function (t) {
                  return [
                    t,
                    e._indices[t]
                      .map(function (e) {
                        return s[e].cssText;
                      })
                      .join(e._optimizeForSpeed ? "" : "\n"),
                  ];
                })
                .filter(function (e) {
                  return !!e[1];
                }),
            );
          }),
          (t.styles = function (e) {
            var t, s;
            return (
              (t = this.cssRules()),
              void 0 === (s = e) && (s = {}),
              t.map(function (e) {
                var t = e[0],
                  r = e[1];
                return i.default.createElement("style", {
                  id: "__" + t,
                  key: "__" + t,
                  nonce: s.nonce ? s.nonce : void 0,
                  dangerouslySetInnerHTML: { __html: r },
                });
              })
            );
          }),
          (t.getIdAndRules = function (e) {
            var t = e.children,
              s = e.dynamic,
              r = e.id;
            if (s) {
              var n = h(r, s);
              return {
                styleId: n,
                rules: Array.isArray(t)
                  ? t.map(function (e) {
                      return x(n, e);
                    })
                  : [x(n, t)],
              };
            }
            return { styleId: h(r), rules: Array.isArray(t) ? t : [t] };
          }),
          (t.selectFromServer = function () {
            return Array.prototype.slice
              .call(document.querySelectorAll('[id^="__jsx-"]'))
              .reduce(function (e, t) {
                return ((e[t.id.slice(2)] = t), e);
              }, {});
          }),
          e
        );
      })(),
      m = n.createContext(null);
    function f() {
      return new p();
    }
    function b() {
      return n.useContext(m);
    }
    m.displayName = "StyleSheetContext";
    var v = i.default.useInsertionEffect || i.default.useLayoutEffect,
      g = "u" > typeof window ? f() : void 0;
    function y(e) {
      var t = g || b();
      return (
        t &&
          ("u" < typeof window
            ? t.add(e)
            : v(
                function () {
                  return (
                    t.add(e),
                    function () {
                      t.remove(e);
                    }
                  );
                },
                [e.id, String(e.dynamic)],
              )),
        null
      );
    }
    ((y.dynamic = function (e) {
      return e
        .map(function (e) {
          return h(e[0], e[1]);
        })
        .join(" ");
    }),
      (s.StyleRegistry = function (e) {
        var t = e.registry,
          s = e.children,
          r = n.useContext(m),
          a = n.useState(function () {
            return r || t || f();
          })[0];
        return i.default.createElement(m.Provider, { value: a }, s);
      }),
      (s.createStyleRegistry = f),
      (s.style = y),
      (s.useStyleRegistry = b));
  },
  37902,
  (e, t, s) => {
    t.exports = e.r(98547).style;
  },
  59749,
  (e) => {
    "use strict";
    var t = e.i(43476),
      s = e.i(71645),
      r = e.i(57688),
      n = e.i(75254);
    let i = (0, n.default)("play", [
        [
          "path",
          {
            d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
            key: "10ikf1",
          },
        ],
      ]),
      a = (0, n.default)("volume-2", [
        [
          "path",
          {
            d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
            key: "uqj9uw",
          },
        ],
        ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
        ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
      ]),
      l = (0, n.default)("volume-x", [
        [
          "path",
          {
            d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
            key: "uqj9uw",
          },
        ],
        ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
        ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
      ]),
      o = "https://image.tmdb.org/t/p",
      c = {
        28: "Action",
        12: "Adventure",
        16: "Animation",
        35: "Comedy",
        80: "Crime",
        99: "Documentary",
        18: "Drama",
        10751: "Family",
        14: "Fantasy",
        36: "History",
        27: "Horror",
        10402: "Music",
        9648: "Mystery",
        10749: "Romance",
        878: "Sci-Fi",
        53: "Thriller",
        10752: "War",
        37: "Western",
        10759: "Action & Adventure",
        10762: "Kids",
        10763: "News",
        10764: "Reality",
        10765: "Sci-Fi & Fantasy",
        10766: "Soap",
        10767: "Talk",
        10768: "War & Politics",
      };
    function d(e, t = "w500") {
      return e ? (e.startsWith("/local:") ? e.slice(7) : `${o}/${t}${e}`) : "";
    }
    function u(e, t = "original") {
      return e ? (e.startsWith("/local:") ? e.slice(7) : `${o}/${t}${e}`) : "";
    }
    function h(e, t) {
      return e.length <= t ? e : e.slice(0, t).trimEnd() + "...";
    }
    function x(e) {
      return "title" in e ? e.title : "name" in e ? e.name : "Unknown";
    }
    function p(e) {
      let t =
        "release_date" in e
          ? e.release_date
          : "first_air_date" in e
            ? e.first_air_date
            : "";
      return t ? new Date(t).getFullYear().toString() : "";
    }
    function m(e) {
      return e
        .map((e) => c[e])
        .filter(Boolean)
        .slice(0, 3);
    }
    function f(e) {
      return Math.round(10 * e);
    }
    function b(e) {
      return e ? "TV-MA" : "TV-14";
    }
    function v({ rating: e = "TV-14" }) {
      return (0, t.jsx)("div", {
        className: "flex items-center",
        children: (0, t.jsx)("div", {
          className:
            "border-l-[3px] border-nf-grey-8/60 bg-nf-grey-3/60 h-[35px] flex items-center justify-center pl-[15px] pr-[50px] py-[8px]",
          children: (0, t.jsx)("span", {
            className: "text-[16px] text-white font-normal",
            children: e,
          }),
        }),
      });
    }
    function g({ items: e, activeIndex: n = 0, onMoreInfo: o }) {
      let [c, d] = (0, s.useState)(!1),
        [p, m] = (0, s.useState)(20),
        f = (0, s.useRef)(null),
        y = e[n] ?? e[0];
      if (!y) return null;
      let j = x(y),
        w = "overview" in y ? y.overview : "";
      u(y.backdrop_path, "original");
      let N = b(y.adult),
        k = "video_path" in y ? y.video_path : void 0;
      return (0, t.jsxs)("section", {
        className:
          "relative w-full h-[120vw] sm:h-[55vw] min-h-[400px] sm:min-h-[480px] max-h-[816px]",
        children: [
          k
            ? (0, t.jsx)(
                "video",
                {
                  ref: f,
                  src: k,
                  autoPlay: !0,
                  muted: !0,
                  loop: !0,
                  playsInline: !0,
                  onLoadedData: (e) => {
                    let t = e.currentTarget;
                    t.play()
                      .then(() => {
                        ((t.muted = !1), (t.volume = 0.2));
                      })
                      .catch(() => {
                        t.muted = !0;
                      });
                  },
                  className:
                    "absolute inset-0 w-full h-full object-cover object-center",
                },
                k,
              )
            : e.map((e, s) => {
                let i = u(e.backdrop_path, "original");
                return i
                  ? (0, t.jsx)(
                      "div",
                      {
                        className:
                          "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                        style: { opacity: +(s === n) },
                        children: (0, t.jsx)(r.default, {
                          src: i,
                          alt: x(e),
                          fill: !0,
                          priority: 0 === s,
                          className: "object-cover object-top",
                          sizes: "100vw",
                        }),
                      },
                      e.id,
                    )
                  : null;
              }),
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-r from-nf-content/70 via-nf-content/25 to-transparent",
          }),
          (0, t.jsx)("div", {
            className:
              "absolute inset-0 bg-gradient-to-t from-nf-content via-transparent to-transparent",
          }),
          (0, t.jsx)("div", {
            className:
              "absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-nf-content to-transparent",
          }),
          (0, t.jsxs)(
            "div",
            {
              className:
                "absolute bottom-[14%] sm:bottom-[18%] left-4 sm:left-[58px] right-4 sm:right-auto max-w-[520px] z-10 animate-[fadeIn_0.8s_ease-out]",
              children: [
                (0, t.jsx)("div", {
                  className: "flex items-center gap-[8px] mb-[12px]",
                  children: (0, t.jsx)("span", {
                    className:
                      "text-nf-grey-8 text-[11px] sm:text-[14px] font-medium tracking-[3px] uppercase",
                    children: "Zazu Originals",
                  }),
                }),
                (0, t.jsx)("h1", {
                  className:
                    "text-[28px] sm:text-[48px] font-bold leading-[1.1] text-white mb-[8px] sm:mb-[16px] drop-shadow-lg",
                  children: j,
                }),
                (0, t.jsx)("p", {
                  className:
                    "hidden sm:block text-[17px] text-white/90 leading-[1.5] mb-[24px] drop-shadow-md",
                  children: h(w, 200),
                }),
                (0, t.jsx)("div", {
                  className: "flex items-center gap-[11px]",
                  children: (0, t.jsxs)("button", {
                    onClick: () => o?.(y),
                    className:
                      "flex items-center gap-[8px] sm:gap-[12px] bg-white text-black rounded-[4px] px-[16px] sm:px-[26px] py-[6px] sm:py-[8px] h-[36px] sm:h-[42px] font-medium text-[14px] sm:text-[16px] tracking-[0.5px] hover:bg-white/75 transition-colors",
                    children: [
                      (0, t.jsx)(i, {
                        size: 24,
                        fill: "black",
                        stroke: "black",
                      }),
                      (0, t.jsx)("span", { children: "Info" }),
                    ],
                  }),
                }),
              ],
            },
            y.id,
          ),
          (0, t.jsxs)("div", {
            className:
              "absolute bottom-[14%] sm:bottom-[18%] right-0 flex items-center gap-[8px] sm:gap-[16px] z-10",
            children: [
              k &&
                (0, t.jsxs)("div", {
                  className:
                    "flex items-center gap-2 bg-black/40 rounded-full px-2 sm:px-3 py-1.5",
                  children: [
                    (0, t.jsx)("button", {
                      onClick: () => {
                        let e = f.current;
                        if (e) {
                          let t = !c;
                          ((e.muted = t), t || (e.volume = p / 100), d(t));
                        }
                      },
                      className: "flex items-center justify-center text-white",
                      "aria-label": c ? "Unmute" : "Mute",
                      children: c
                        ? (0, t.jsx)(l, {
                            size: 16,
                            className: "sm:w-[18px] sm:h-[18px]",
                          })
                        : (0, t.jsx)(a, {
                            size: 16,
                            className: "sm:w-[18px] sm:h-[18px]",
                          }),
                    }),
                    (0, t.jsx)("input", {
                      type: "range",
                      min: 0,
                      max: 100,
                      value: c ? 0 : p,
                      onChange: (e) => {
                        var t;
                        let s;
                        return (
                          m((t = Number(e.target.value))),
                          d(0 === t),
                          void (
                            (s = f.current) &&
                            ((s.muted = 0 === t), (s.volume = t / 100))
                          )
                        );
                      },
                      className:
                        "hidden sm:block w-[80px] accent-white h-[3px] cursor-pointer",
                      "aria-label": "Volume",
                    }),
                  ],
                }),
              (0, t.jsx)(v, { rating: N }),
            ],
          }),
        ],
      });
    }
    let y = (0, n.default)("chevron-left", [
        ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
      ]),
      j = (0, n.default)("chevron-right", [
        ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
      ]),
      w = (0, n.default)("plus", [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }],
      ]),
      N = (0, n.default)("thumbs-up", [
        [
          "path",
          {
            d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
            key: "emmmcr",
          },
        ],
        ["path", { d: "M7 10v12", key: "1qc93n" }],
      ]);
    function k({
      item: e,
      variant: n = "backdrop",
      rank: a,
      Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pump: l,
      onOpenModal: o,
    }) {
      let [c, u] = (0, s.useState)(!1),
        h = x(e),
        m = "poster" === n,
        f = m
          ? d(e.poster_path, "w500") || d(e.backdrop_path, "w780")
          : d(e.backdrop_path, "w780") || d(e.poster_path, "w500"),
        b = p(e),
        v = Math.min(99, Math.floor(60 + (e.vote_average / 10) * 39)),
        g = e.adult ? "18+" : "PG-13";
      return m
        ? (0, t.jsxs)("div", {
            className: `relative flex-shrink-0 ${l ? "cursor-default" : "cursor-pointer"}`,
            onClick: () => !l && o?.(e),
            children: [
              (0, t.jsx)("div", {
                className: `relative w-[110px] sm:w-[150px] aspect-[2/3] bg-nf-grey-2 overflow-hidden transition-all duration-200 ${l ? "hover:grayscale hover:opacity-80" : "hover:scale-105"}`,
                children:
                  f &&
                  (0, t.jsx)(r.default, {
                    src: f,
                    alt: h,
                    width: 150,
                    height: 225,
                    loading: "lazy",
                    className: "h-full w-full object-cover",
                  }),
              }),
              (0, t.jsx)("p", {
                className:
                  "text-[10px] sm:text-[11px] text-nf-grey-5 mt-1 text-center w-[110px] sm:w-[150px] h-4",
                children: l ? "Coming Soon" : "",
              }),
            ],
          })
        : (0, t.jsx)("div", {
            className: "relative flex-shrink-0 w-full cursor-pointer",
            style: { zIndex: c ? 20 : 1 },
            onMouseEnter: () => u(!0),
            onMouseLeave: () => u(!1),
            onClick: () => o?.(e),
            children: (0, t.jsxs)("div", {
              className: "relative transition-transform duration-300 ease-out",
              style: { transform: c ? "scale(1.12)" : "scale(1)" },
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "relative w-full bg-nf-grey-2 rounded-[2px] overflow-hidden aspect-video",
                  children: [
                    f &&
                      (0, t.jsx)(r.default, {
                        src: f,
                        alt: h,
                        width: 240,
                        height: 135,
                        loading: "lazy",
                        className: "h-full w-full object-cover",
                      }),
                    (0, t.jsx)("div", {
                      className: `absolute inset-0 transition-opacity duration-200 ${c ? "opacity-100" : "opacity-0"}`,
                      style: {
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
                      },
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: `absolute left-0 right-0 px-2 pb-2 pt-1 space-y-1 bg-nf-surface rounded-b-[4px] transition-opacity duration-200 ${c ? "opacity-100" : "opacity-0 pointer-events-none"}`,
                  style: { top: "100%" },
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-1.5 pt-1",
                      children: [
                        (0, t.jsx)("button", {
                          "aria-label": "Play",
                          className:
                            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white hover:bg-nf-grey-8 transition-colors",
                          onClick: (e) => e.stopPropagation(),
                          children: (0, t.jsx)(i, {
                            className: "h-3.5 w-3.5 translate-x-[1px]",
                            fill: "black",
                            stroke: "black",
                          }),
                        }),
                        (0, t.jsx)("button", {
                          "aria-label": "Add to My List",
                          className:
                            "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white text-white hover:border-white/70 transition-colors",
                          onClick: (e) => e.stopPropagation(),
                          children: (0, t.jsx)(w, { className: "h-3 w-3" }),
                        }),
                        (0, t.jsx)("button", {
                          "aria-label": "Rate",
                          className:
                            "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white text-white hover:border-white/70 transition-colors",
                          onClick: (e) => e.stopPropagation(),
                          children: (0, t.jsx)(N, { className: "h-3 w-3" }),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-1.5 flex-wrap",
                      children: [
                        (0, t.jsxs)("span", {
                          className: "text-[13px] font-bold",
                          style: { color: "#46d369" },
                          children: [v, "% Match"],
                        }),
                        b &&
                          (0, t.jsx)("span", {
                            className: "text-[13px] text-nf-grey-7",
                            children: b,
                          }),
                        (0, t.jsx)("span", {
                          className: "text-[11px] leading-none",
                          style: {
                            border: "1px solid #b3b3b3",
                            color: "#b3b3b3",
                            padding: "2px 4px",
                          },
                          children: g,
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "text-[13px] font-medium text-white line-clamp-1",
                      children: h,
                    }),
                  ],
                }),
              ],
            }),
          });
    }
    var _ = e.i(64659);
    function S({ rank: e }) {
      return (0, t.jsx)("span", {
        className: "text-[120px] font-black leading-none select-none",
        style: {
          color: "transparent",
          WebkitTextStroke: "4px rgba(128,128,128,0.7)",
          fontFamily: "var(--font-accent), Impact, sans-serif",
          letterSpacing: "-6px",
        },
        children: e,
      });
    }
    function z({ item: e, rank: n, onOpenModal: a }) {
      let [l, o] = (0, s.useState)(!1),
        c = (0, s.useRef)(null),
        u = x(e),
        h = d(e.backdrop_path, "w780") || d(e.poster_path, "w500"),
        b = p(e),
        v = m(e.genre_ids),
        g = f(e.vote_average),
        y = (0, s.useCallback)(() => {
          c.current = setTimeout(() => o(!0), 300);
        }, []),
        j = (0, s.useCallback)(() => {
          (c.current && clearTimeout(c.current), o(!1));
        }, []);
      return (0, t.jsx)("div", {
        className: "relative flex-shrink-0 w-[200px]",
        onMouseEnter: y,
        onMouseLeave: j,
        children: (0, t.jsxs)("div", {
          className: `relative transition-all duration-300 ease-out ${l ? "scale-[1.3] z-20 shadow-2xl shadow-black/80" : "scale-100 z-0"}`,
          style: { transformOrigin: "center top" },
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-end",
              children: [
                (0, t.jsx)("div", {
                  className: "flex-shrink-0 mr-[-8px] z-10",
                  children: (0, t.jsx)(S, { rank: n }),
                }),
                (0, t.jsx)("div", {
                  className:
                    "relative w-[130px] h-[180px] rounded-[4px] overflow-hidden bg-nf-grey-2 flex-shrink-0",
                  children:
                    h &&
                    (0, t.jsx)(r.default, {
                      src: h,
                      alt: u,
                      fill: !0,
                      className: "object-cover",
                      sizes: "130px",
                      loading: "lazy",
                    }),
                }),
              ],
            }),
            l &&
              (0, t.jsxs)("div", {
                className: "bg-nf-surface p-[12px] rounded-b-[4px]",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-[6px] mb-[8px]",
                    children: [
                      (0, t.jsx)("button", {
                        className:
                          "w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center hover:bg-white/80 transition-colors",
                        children: (0, t.jsx)(i, {
                          size: 14,
                          fill: "black",
                          stroke: "black",
                        }),
                      }),
                      (0, t.jsx)("button", {
                        className:
                          "w-[30px] h-[30px] rounded-full border-2 border-nf-grey-5/50 flex items-center justify-center hover:border-white transition-colors",
                        children: (0, t.jsx)(w, {
                          size: 14,
                          className: "text-white",
                        }),
                      }),
                      (0, t.jsx)("button", {
                        className:
                          "w-[30px] h-[30px] rounded-full border-2 border-nf-grey-5/50 flex items-center justify-center hover:border-white transition-colors",
                        children: (0, t.jsx)(N, {
                          size: 12,
                          className: "text-white",
                        }),
                      }),
                      (0, t.jsx)("button", {
                        onClick: () => a?.(e),
                        className:
                          "w-[30px] h-[30px] rounded-full border-2 border-nf-grey-5/50 flex items-center justify-center hover:border-white transition-colors ml-auto",
                        children: (0, t.jsx)(_.ChevronDown, {
                          size: 14,
                          className: "text-white",
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-[6px] mb-[4px]",
                    children: [
                      (0, t.jsxs)("span", {
                        className: "text-[#46d369] text-[12px] font-semibold",
                        children: [g, "% Match"],
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "border border-nf-grey-6 text-nf-grey-7 text-[10px] px-[4px] py-[1px]",
                        children: e.adult ? "TV-MA" : "TV-14",
                      }),
                      b &&
                        (0, t.jsx)("span", {
                          className: "text-nf-grey-7 text-[11px]",
                          children: b,
                        }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "flex items-center gap-[4px] flex-wrap",
                    children: v.map((e, s) =>
                      (0, t.jsxs)(
                        "span",
                        {
                          className: "flex items-center text-[11px] text-white",
                          children: [
                            s > 0 &&
                              (0, t.jsx)("span", {
                                className: "text-nf-grey-4 mx-[3px]",
                                children: "•",
                              }),
                            e,
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
          ],
        }),
      });
    }
    function C({
      title: e,
      items: r,
      isTopTen: n = !1,
      variant: i = "backdrop",
      Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pump: a = !1,
      Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pumpAfter: l,
      onOpenModal: o,
    }) {
      let c = (0, s.useRef)(null),
        [d, u] = (0, s.useState)(!1),
        [h, x] = (0, s.useState)(!0),
        p = (0, s.useCallback)(() => {
          let e = c.current;
          e && x(e.scrollLeft < e.scrollWidth - e.clientWidth - 10);
        }, []);
      (0, s.useEffect)(() => {
        p();
        let e = c.current;
        if (e)
          return (
            e.addEventListener("scroll", p, { passive: !0 }),
            () => e.removeEventListener("scroll", p)
          );
      }, [p]);
      let m = (e) => {
        let t = c.current;
        if (!t) return;
        u(!0);
        let { scrollLeft: s, clientWidth: r } = t;
        (t.scrollTo({ left: "left" === e ? s - r : s + r, behavior: "smooth" }),
          0 === s &&
            "left" === e &&
            t.scrollTo({ left: t.scrollWidth, behavior: "smooth" }));
      };
      return r.length
        ? (0, t.jsx)("section", {
            "aria-label": `Carousel of ${e}`,
            className: "bg-nf-content",
            children: (0, t.jsxs)("div", {
              className:
                "w-full max-w-screen-2xl px-4 sm:px-12 pb-6 pt-2 space-y-2",
              children: [
                (0, t.jsx)("h2", {
                  className:
                    "text-[16px] sm:text-[20px] font-medium text-white cursor-default",
                  children: e,
                }),
                (0, t.jsxs)("div", {
                  className: "group relative",
                  children: [
                    r.length > 5 &&
                      (0, t.jsx)("button", {
                        onClick: () => m("left"),
                        className: `absolute left-0 top-0 z-30 flex h-full w-10 items-center justify-center bg-black/60 text-white opacity-0 transition-opacity duration-200 hover:bg-black/80 group-hover:opacity-100 ${!d ? "!hidden" : ""}`,
                        "aria-label": "Scroll left",
                        children: (0, t.jsx)(y, { className: "h-8 w-8" }),
                      }),
                    r.length > 5 &&
                      h &&
                      (0, t.jsx)("button", {
                        onClick: () => m("right"),
                        className:
                          "absolute right-0 top-0 z-30 flex h-full w-10 items-center justify-center bg-black/60 text-white opacity-0 transition-opacity duration-200 hover:bg-black/80 group-hover:opacity-100",
                        "aria-label": "Scroll right",
                        children: (0, t.jsx)(j, { className: "h-8 w-8" }),
                      }),
                    (0, t.jsx)("div", {
                      ref: c,
                      className: `scrollbar-hide flex h-full w-full items-start overflow-x-auto overflow-y-hidden ${"poster" === i ? "gap-[16px]" : "gap-[4px]"}`,
                      children: r.map((e, s) =>
                        n
                          ? (0, t.jsx)(
                              z,
                              { item: e, rank: s + 1, onOpenModal: o },
                              e.id,
                            )
                          : (0, t.jsx)(
                              k,
                              {
                                item: e,
                                variant: i,
                                rank: void 0,
                                Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pump: a || (null != l && s >= l),
                                onOpenModal: o,
                              },
                              e.id,
                            ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          })
        : null;
    }
    function R({ title: e, items: s, onOpenModal: r }) {
      if (!s.length) return null;
      let n = s.slice(0, 16);
      return (0, t.jsx)("section", {
        className: "bg-nf-content",
        children: (0, t.jsxs)("div", {
          className: "w-full max-w-screen-2xl px-4 sm:px-12 pb-8 pt-4",
          children: [
            (0, t.jsx)("h2", {
              className:
                "text-[16px] sm:text-[20px] font-medium text-white mb-3 sm:mb-4 cursor-default",
              children: e,
            }),
            (0, t.jsx)("div", {
              className:
                "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2",
              children: n.map((e) =>
                (0, t.jsx)(
                  "div",
                  {
                    className: "w-full",
                    children: (0, t.jsx)(k, { item: e, onOpenModal: r }),
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      });
    }
    var M = e.i(37902);
    let F = (0, n.default)("x", [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
      ]),
      A = (0, n.default)("pause", [
        [
          "rect",
          { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" },
        ],
        [
          "rect",
          { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" },
        ],
      ]),
      T = (0, n.default)("thumbs-down", [
        [
          "path",
          {
            d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",
            key: "m61m77",
          },
        ],
        ["path", { d: "M17 14V2", key: "8ymqnk" }],
      ]);
    function E({ item: e, onClose: n }) {
      let o = (0, s.useRef)(null),
        c = (0, s.useRef)(null),
        [d, v] = (0, s.useState)(!0),
        [g, y] = (0, s.useState)(50),
        [j, k] = (0, s.useState)(!0),
        _ = (0, s.useCallback)(() => {
          (o.current?.close(), n());
        }, [n]);
      if (
        ((0, s.useEffect)(() => {
          let t = o.current;
          if (t)
            return (
              e
                ? (t.open || t.showModal(),
                  (document.body.style.overflow = "hidden"),
                  v(!0),
                  k(!0))
                : (t.close(), (document.body.style.overflow = "")),
              () => {
                document.body.style.overflow = "";
              }
            );
        }, [e]),
        (0, s.useEffect)(() => {
          let e = o.current;
          if (!e) return;
          let t = (e) => {
            (e.preventDefault(), _());
          };
          return (
            e.addEventListener("cancel", t),
            () => e.removeEventListener("cancel", t)
          );
        }, [_]),
        !e)
      )
        return null;
      let S = x(e),
        z = u(e.backdrop_path, "w1280"),
        C = "overview" in e ? e.overview : "",
        R = p(e),
        I = m(e.genre_ids),
        O = f(e.vote_average),
        L = b(e.adult),
        P = "video_path" in e ? e.video_path : void 0;
      return (0, t.jsxs)("dialog", {
        ref: o,
        onClick: (e) => {
          e.target === o.current && _();
        },
        className:
          "jsx-b1f695e7d8296d81 fixed inset-0 z-[100] w-full max-w-[850px] m-auto p-0 sm:p-0 bg-transparent border-none outline-none backdrop:bg-black/70 backdrop:backdrop-blur-sm max-sm:!max-w-full max-sm:!w-full max-sm:!h-full max-sm:!max-h-full",
        children: [
          (0, t.jsxs)("div", {
            className:
              "jsx-b1f695e7d8296d81 bg-nf-surface rounded-lg overflow-hidden shadow-2xl animate-[modalIn_0.3s_ease-out]",
            children: [
              (0, t.jsxs)("div", {
                className: "jsx-b1f695e7d8296d81 relative aspect-video",
                children: [
                  P
                    ? (0, t.jsx)("video", {
                        ref: c,
                        src: P,
                        autoPlay: !0,
                        muted: !0,
                        loop: !0,
                        playsInline: !0,
                        className:
                          "jsx-b1f695e7d8296d81 absolute inset-0 w-full h-full object-cover",
                      })
                    : z
                      ? (0, t.jsx)(r.default, {
                          src: z,
                          alt: S,
                          fill: !0,
                          className: "object-cover",
                          sizes: "850px",
                        })
                      : null,
                  (0, t.jsx)("div", {
                    className:
                      "jsx-b1f695e7d8296d81 absolute inset-0 bg-gradient-to-t from-nf-surface via-transparent to-transparent",
                  }),
                  (0, t.jsx)("button", {
                    onClick: _,
                    className:
                      "jsx-b1f695e7d8296d81 absolute top-[16px] right-[16px] w-[36px] h-[36px] rounded-full bg-nf-surface flex items-center justify-center hover:bg-nf-grey-3 transition-colors z-10",
                    children: (0, t.jsx)(F, {
                      size: 20,
                      className: "text-white",
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "jsx-b1f695e7d8296d81 absolute bottom-[16px] sm:bottom-[24px] left-3 sm:left-[48px] right-3 sm:right-[48px]",
                    children: [
                      (0, t.jsx)("h2", {
                        className:
                          "jsx-b1f695e7d8296d81 text-[22px] sm:text-[32px] font-bold text-white mb-[8px] sm:mb-[16px] drop-shadow-lg",
                        children: S,
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "jsx-b1f695e7d8296d81 flex items-center gap-[6px] sm:gap-[8px] flex-wrap",
                        children: [
                          (0, t.jsx)("button", {
                            onClick: () => {
                              let e = c.current;
                              e && (j ? e.pause() : e.play(), k(!j));
                            },
                            className:
                              "jsx-b1f695e7d8296d81 flex items-center gap-[6px] sm:gap-[8px] bg-white text-black rounded-[4px] px-[16px] sm:px-[24px] py-[5px] sm:py-[6px] font-medium text-[14px] sm:text-[16px] hover:bg-white/75 transition-colors",
                            children: j
                              ? (0, t.jsxs)(t.Fragment, {
                                  children: [
                                    (0, t.jsx)(A, {
                                      size: 20,
                                      fill: "black",
                                      stroke: "black",
                                    }),
                                    " Pause",
                                  ],
                                })
                              : (0, t.jsxs)(t.Fragment, {
                                  children: [
                                    (0, t.jsx)(i, {
                                      size: 20,
                                      fill: "black",
                                      stroke: "black",
                                    }),
                                    " Play",
                                  ],
                                }),
                          }),
                          (0, t.jsx)("button", {
                            className:
                              "jsx-b1f695e7d8296d81 w-[34px] h-[34px] sm:w-[40px] sm:h-[40px] rounded-full border-2 border-nf-grey-5/50 bg-nf-bg/60 flex items-center justify-center hover:border-white transition-colors",
                            children: (0, t.jsx)(w, {
                              size: 16,
                              className: "text-white sm:w-[18px] sm:h-[18px]",
                            }),
                          }),
                          (0, t.jsx)("button", {
                            className:
                              "jsx-b1f695e7d8296d81 w-[34px] h-[34px] sm:w-[40px] sm:h-[40px] rounded-full border-2 border-nf-grey-5/50 bg-nf-bg/60 flex items-center justify-center hover:border-white transition-colors",
                            children: (0, t.jsx)(N, {
                              size: 14,
                              className: "text-white sm:w-[16px] sm:h-[16px]",
                            }),
                          }),
                          (0, t.jsx)("button", {
                            className:
                              "jsx-b1f695e7d8296d81 w-[34px] h-[34px] sm:w-[40px] sm:h-[40px] rounded-full border-2 border-nf-grey-5/50 bg-nf-bg/60 flex items-center justify-center hover:border-white transition-colors",
                            children: (0, t.jsx)(T, {
                              size: 14,
                              className: "text-white sm:w-[16px] sm:h-[16px]",
                            }),
                          }),
                          P &&
                            (0, t.jsxs)("div", {
                              className:
                                "jsx-b1f695e7d8296d81 flex items-center gap-2 ml-auto bg-black/40 rounded-full px-3 py-1.5",
                              children: [
                                (0, t.jsx)("button", {
                                  onClick: () => {
                                    let e = c.current;
                                    e &&
                                      ((e.muted = !e.muted),
                                      v(e.muted),
                                      e.muted || (e.volume = g / 100));
                                  },
                                  className:
                                    "jsx-b1f695e7d8296d81 flex items-center justify-center text-white",
                                  children: d
                                    ? (0, t.jsx)(l, { size: 18 })
                                    : (0, t.jsx)(a, { size: 18 }),
                                }),
                                (0, t.jsx)("input", {
                                  type: "range",
                                  min: 0,
                                  max: 100,
                                  value: d ? 0 : g,
                                  onChange: (e) => {
                                    var t;
                                    let s;
                                    return (
                                      y((t = Number(e.target.value))),
                                      v(0 === t),
                                      void (
                                        (s = c.current) &&
                                        ((s.muted = 0 === t),
                                        (s.volume = t / 100))
                                      )
                                    );
                                  },
                                  "aria-label": "Volume",
                                  className:
                                    "jsx-b1f695e7d8296d81 w-[80px] accent-white h-[3px] cursor-pointer",
                                }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className:
                  "jsx-b1f695e7d8296d81 px-4 sm:px-[48px] py-[16px] sm:py-[24px]",
                children: (0, t.jsxs)("div", {
                  className:
                    "jsx-b1f695e7d8296d81 flex flex-col sm:flex-row gap-[16px] sm:gap-[32px]",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "jsx-b1f695e7d8296d81 flex-1",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "jsx-b1f695e7d8296d81 flex items-center gap-[8px] mb-[16px]",
                          children: [
                            (0, t.jsxs)("span", {
                              className:
                                "jsx-b1f695e7d8296d81 text-[#46d369] text-[16px] font-semibold",
                              children: [O, "% Match"],
                            }),
                            R &&
                              (0, t.jsx)("span", {
                                className:
                                  "jsx-b1f695e7d8296d81 text-nf-grey-7 text-[16px]",
                                children: R,
                              }),
                            (0, t.jsx)("span", {
                              className:
                                "jsx-b1f695e7d8296d81 border border-nf-grey-6 text-nf-grey-7 text-[12px] px-[6px] py-[1px]",
                              children: L,
                            }),
                            (0, t.jsx)("span", {
                              className:
                                "jsx-b1f695e7d8296d81 border border-nf-grey-6 text-nf-grey-8 text-[11px] px-[6px] py-[2px] rounded-[3px]",
                              children: "HD",
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "jsx-b1f695e7d8296d81 text-[14px] text-white/90 leading-[1.6]",
                          children: h(C, 400),
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className:
                        "jsx-b1f695e7d8296d81 sm:w-[200px] flex-shrink-0",
                      children:
                        I.length > 0 &&
                        (0, t.jsxs)("div", {
                          className: "jsx-b1f695e7d8296d81 mb-[12px]",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "jsx-b1f695e7d8296d81 text-[13px] text-nf-grey-5",
                              children: "Genres: ",
                            }),
                            (0, t.jsx)("span", {
                              className:
                                "jsx-b1f695e7d8296d81 text-[13px] text-white",
                              children: I.join(", "),
                            }),
                          ],
                        }),
                    }),
                  ],
                }),
              }),
            ],
          }),
          (0, t.jsx)(M.default, {
            id: "b1f695e7d8296d81",
            children:
              "@keyframes modalIn{0%{opacity:0;transform:scale(.95)translateY(10px)}to{opacity:1;transform:scale(1)translateY(0)}}",
          }),
        ],
      });
    }
    e.s(
      [
        "default",
        0,
        function ({
          heroItem: e,
          watchNow: r,
          trending: n,
          netflixOriginals: i,
          topRated: a,
          actionMovies: l,
        }) {
          let [o, c] = (0, s.useState)(null),
            [d, u] = (0, s.useState)(0),
            h = (0, s.useMemo)(() => [...r, ...n], [r, n]),
            x = [...i, ...a, ...l];
          return (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)(g, { items: r, activeIndex: d, onMoreInfo: c }),
              (0, t.jsxs)("div", {
                className: "relative z-10 mt-[-60px] sm:mt-[-100px]",
                children: [
                  (0, t.jsx)(C, {
                    title: "Zazu Originals",
                    variant: "poster",
                    items: h,
                    Bp7ivPMccQTVQp32A4Mn8djJn54QLsgpj5twMSY1pumpAfter: r.length,
                    onOpenModal: (e) => {
                      let t = r.findIndex((t) => t.id === e.id);
                      t >= 0
                        ? (u(t),
                          window.scrollTo({ top: 0, behavior: "smooth" }))
                        : c(e);
                    },
                  }),
                  (0, t.jsx)(R, {
                    title: "All Movies & Shows Coming Soon",
                    items: x,
                    onOpenModal: c,
                  }),
                ],
              }),
              (0, t.jsx)(E, { item: o, onClose: () => c(null) }),
            ],
          });
        },
      ],
      59749,
    );
  },
  94624,
  (e) => {
    "use strict";
    var t = e.i(43476),
      s = e.i(71645);
    function r({ onComplete: e }) {
      let [n, i] = (0, s.useState)(!1),
        a = (0, s.useRef)(null);
      return (0, t.jsx)("div", {
        className: `fixed inset-0 z-[200] bg-black flex items-center justify-center transition-opacity duration-700 ${n ? "opacity-0" : "opacity-100"}`,
        children: (0, t.jsx)("video", {
          ref: a,
          src: "/zazu-intro.mp4",
          autoPlay: !0,
          muted: !0,
          playsInline: !0,
          onEnded: () => {
            (i(!0), setTimeout(e, 800));
          },
          className: "w-full h-full object-contain",
        }),
      });
    }
    e.s(
      [
        "default",
        0,
        function ({ children: e }) {
          let [n, i] = (0, s.useState)(!1);
          return n
            ? (0, t.jsx)("div", {
                className: "animate-[fadeIn_0.8s_ease-out]",
                children: e,
              })
            : (0, t.jsx)(r, { onComplete: () => i(!0) });
        },
      ],
      94624,
    );
  },
]);

"use strict";
(globalThis.webpackJsonpConsentmo = globalThis.webpackJsonpConsentmo || []).push([
    [159], {
        2159(e, t, c) {
            c.r(t), c.d(t, {
                blockContentAccessibility() {
                    return k
                },
                cookieDescriptionEventListeners() {
                    return s
                },
                focusElement() {
                    return d
                },
                isEscapePressed() {
                    return g
                },
                keyboardNavigationAccessibility() {
                    return y
                },
                modernLayoutAccessibility() {
                    return a
                },
                preventCategoryFocusWhenIsClicked() {
                    return r
                },
                reopenWidgetEventListeners() {
                    return l
                }
            });
            var n = c(8529),
                o = c(4516);
            const i = (e, t) => {
                    const c = (0, o.d)();
                    let n = c.querySelector(".cc-settings-dialog.classic .cookie-settings-sections .cookie-settings-section.active"),
                        i = c.querySelector(".cc-settings-dialog.classic .cookie-settings-sections .cookie-settings-section:last-child"),
                        s = c.querySelector(".cc-settings-dialog.classic .classic-switch.active"),
                        l = s ? .querySelector("input"),
                        r = c.querySelector(".cc-settings-dialog.classic .cc-btn-cookie-info-container"),
                        a = c.querySelector(".cc-settings-dialog.classic .cc-btn-accept-selected") ? ? c.querySelector(".cc-settings-dialog.classic .isense-cc-highlight button");
                    e ? c.activeElement ? .classList.contains("cookie-settings-section") && c.activeElement.previousElementSibling ? .classList.contains("active") ? s && l && !l.disabled ? t(l) : r && t(r) : c.activeElement === l ? t(r || n) : c.activeElement === a && i !== n ? t(i) : c.activeElement === r && t(n) : c.activeElement === n ? r ? t(r) : s && l && !l.disabled ? t(l) : t(n ? .nextElementSibling) : c.activeElement === i ? t(a) : c.activeElement === l ? t(i === n ? a : n ? .nextElementSibling) : c.activeElement === r && l && l.disabled && t(n ? .nextElementSibling)
                },
                s = () => {
                    const e = (0, o.d)();
                    let t = e.querySelector(".cc-btn-close-info");
                    t ? .focus(), e.querySelectorAll("#analytics_cookies_info, #marketing_cookies_info, #strict_cookies_info, #functionality_cookies_info").forEach((e => {
                        e.addEventListener("keydown", (e => {
                            const t = e,
                                c = e.target,
                                n = 9 === t.keyCode || "Tab" === t.key || "Tab" === t.code,
                                o = 27 === t.keyCode || "Escape" === t.key || "Escape" === t.code;
                            if (Array.isArray(c)) n && (c[0] ? .focus(), e.preventDefault()), o && (c[0] ? .click(), e.preventDefault());
                            else {
                                let t = c.nextElementSibling;
                                null == t && (t = c), n && (t.focus(), e.preventDefault()), o && (c.click(), e.preventDefault())
                            }
                        }))
                    }))
                },
                l = () => {
                    (0, o.d)().querySelectorAll(".isense-reopen-widget-button, .isense-reopen-widget-link").forEach((e => {
                        "LI" !== e.parentNode ? .nodeName && "A" !== e.parentNode ? .nodeName || u(e.parentNode), u(e)
                    }))
                },
                r = () => {
                    (0, o.d)().querySelectorAll(".cc-settings-dialog.classic .cookie-settings-sections .cookie-settings-section").forEach((e => {
                        e.addEventListener("mousedown", (e => {
                            e.preventDefault()
                        }))
                    }))
                },
                a = () => {},
                d = e => {
                    setTimeout((() => {
                        e.focus()
                    }), 50)
                };

            function u(e) {
                e.addEventListener("keydown", (e => {
                    const t = e;
                    let c = 32 === t.keyCode || " " === t.key || "Space" === t.code;
                    (13 === t.keyCode || "Enter" === t.key || "Enter" === t.code || c) && e.preventDefault()
                }))
            }
            const y = () => {
                    const e = (0, o.d)();
                    let t = e.querySelector(".cc-settings-dialog");
                    if (!t) return () => {};
                    const c = t => {
                        let c, o = t,
                            s = 9 === o.keyCode || "Tab" === o.key || "Tab" === o.code,
                            l = 27 === o.keyCode || "Escape" === o.key || "Escape" === o.code,
                            r = e.querySelector(".cc-settings-dialog"),
                            a = e => {
                                e && "function" == typeof e.focus && (e.focus(), o.preventDefault())
                            },
                            d = e.querySelectorAll(".cc-settings-dialog .cc-btn-close-settings")[0];
                        c = "1" == n.Ay.powered_by_consentmo && e.querySelectorAll(".cc-free-watermark-child a").length > 0 ? e.querySelectorAll(".cc-free-watermark-child a")[e.querySelectorAll(".cc-free-watermark-child a").length - 1] : e.querySelectorAll(".isense-cc-highlight button")[e.querySelectorAll(".isense-cc-highlight button").length - 1], l && d && (d.click(), o.preventDefault()), s && (o.shiftKey ? e.activeElement === d && c ? a(c) : r && r.classList.contains("classic") && window.innerWidth >= 1025 && i(!0, a) : e.activeElement === c && d ? a(d) : r && r.classList.contains("classic") && window.innerWidth >= 1025 && i(!1, a))
                    };
                    return t.addEventListener("keydown", c), () => t.removeEventListener("keydown", c)
                },
                g = e => {
                    let t = (0, o.d)().querySelector(".cc-settings-dialog");
                    if (!t) return () => {};
                    const c = t => {
                        let c = t;
                        (27 === c.keyCode || "Escape" === c.key || "Escape" === c.code) && e()
                    };
                    return t.addEventListener("keydown", c), () => t.removeEventListener("keydown", c)
                },
                k = () => {
                    const e = (0, o.d)();
                    let t;
                    t = "banner" == n.Ay.bar_type ? e.querySelector(".isense-cookieconsent-wrapper") : "box" == n.Ay.bar_type ? e.querySelector(".csm-cookie-box") : e.querySelector(".csm-dialog"), t && t.addEventListener("keydown", (t => {
                        let c, o, i = t,
                            s = 9 === i.keyCode || "Tab" === i.key || "Tab" === i.code,
                            l = e => {
                                e && "function" == typeof e.focus && (e.focus(), i.preventDefault())
                            };
                        "banner" == n.Ay.bar_type ? (c = e.querySelectorAll(".isense-cookieconsent-wrapper p a")[0], o = "1" == n.Ay.close_button_icon ? e.querySelectorAll(".isense-close-icon")[0] : e.querySelectorAll(".isense-cc-highlight button")[e.querySelectorAll(".isense-cc-highlight button").length - 1]) : "box" == n.Ay.bar_type ? (c = e.querySelectorAll(".csm-ccb-content p span")[0], o = "1" == n.Ay.close_button_icon ? e.querySelectorAll(".isense-close-icon")[0] : e.querySelectorAll(".isense-cc-highlight button")[e.querySelectorAll(".isense-cc-highlight button").length - 1]) : (c = e.querySelectorAll(".csm-ccd-body-info p span")[0], o = e.querySelectorAll(".isense-cc-consent-verification a")[0]), s && (i.shiftKey && e.activeElement === c && o ? l(o) : e.activeElement === o && c && l(c))
                    }))
                }
        }
    }
]);
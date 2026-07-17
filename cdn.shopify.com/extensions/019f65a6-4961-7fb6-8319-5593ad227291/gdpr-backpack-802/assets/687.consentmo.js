"use strict";
(globalThis.webpackJsonpConsentmo = globalThis.webpackJsonpConsentmo || []).push([
    [687], {
        2687(a, e, t) {
            t.r(e), t.d(e, {
                buildSmartGeoRegionSettingsLookupKeys() {
                    return g
                },
                getCheckboxesBehaviorForButtonSelection() {
                    return r
                },
                getSmartDefaultForRegion() {
                    return c
                },
                isApanzpaRegionKey() {
                    return s
                },
                isGdprButtonSelection() {
                    return p
                },
                isGenericUsStateRegionKey() {
                    return o
                },
                isWorldwideSelected() {
                    return u
                },
                mergeImpliedConsentSettings() {
                    return m
                },
                normalizeButtonSelection() {
                    return n
                },
                resolveSmartGeoRegionSettingsEntry() {
                    return h
                },
                shouldUseImpliedConsentForSmartGeo() {
                    return i
                }
            });
            const r = (a, e, t) => "a,d" === a || "p" === a || "a,p" === a && s(t) || "a" === a ? 1 : e,
                p = a => "a,p,r" === a.split(",").map((a => a.trim())).sort().join(","),
                n = a => a.split(",").map((a => a.trim())).filter(Boolean).sort().join(","),
                s = a => {
                    if (!a) return !1;
                    const e = a.toLowerCase();
                    return "apanzpa" === e || e.startsWith("apanzpa-")
                },
                o = a => {
                    if (!a) return !1;
                    const e = a.toLowerCase();
                    if ("usa" === e || "us" === e) return !1;
                    if (!e.startsWith("usa-")) return !1;
                    const t = e.slice(4);
                    return 2 === t.length && /^[a-z]{2}$/.test(t)
                },
                i = (a, e, t) => "AU" !== e && !!t && "implied" === t,
                d = new Set(["ccpa-cpra", "usa-ca"]),
                c = a => {
                    if (!a) return;
                    const e = a.toLowerCase();
                    return e.startsWith("gdpr-") || "gdpr" === e || d.has(e) ? "a,r,p" : "usa" === e || e.startsWith("usa-") || ["vcdpa", "cpa", "ctdpa", "ucpa", "fdbr", "ocpa", "tdpsa", "mcdpa", "mncdpa", "tipa", "dpdpa", "icdpa", "modpa", "ndpa", "nhdpa", "njdpa", "kcdpa", "in_icdpa", "ridtppa"].includes(e) ? "a,d" : "pipeda" === e || e.startsWith("pipeda-") ? "a,r,p" : "apanzpa" === e || e.startsWith("apanzpa-") ? "a,p" : ["lgpd", "appi", "pdpa", "popia", "kvkk", "uae", "india", "china", "hong-kong", "singapore", "malaysia", "indonesia", "philippines", "south-korea", "saudi-arabia", "turkey"].includes(e) ? "a,r,p" : void 0
                },
                u = a => {
                    const e = a.regions_tags ? ? [];
                    return !e || 0 === e.length || 1 === e.length && "globally" === e[0] ? .toLowerCase()
                },
                l = new Set(["ccpa-cpra", "vcdpa", "cpa", "ctdpa", "ucpa", "fdbr", "ocpa", "tdpsa", "mcdpa", "mncdpa", "tipa", "dpdpa", "icdpa", "modpa", "ndpa", "nhdpa", "njdpa", "kcdpa", "in_icdpa", "ridtppa"]),
                g = (a = "") => {
                    const e = String(a || "").trim().toLowerCase();
                    if (!e) return [];
                    const t = new Set([e]);
                    if (e.startsWith("gdpr-")) {
                        const a = e.slice(5);
                        a && t.add(a)
                    } else 2 === e.length && t.add(`gdpr-${e}`);
                    return ("us" === e || "usa" === e || e.startsWith("usa-") || l.has(e)) && (t.add("usa"), t.add("us")), ("ca" === e || "pipeda" === e || e.startsWith("pipeda-")) && (t.add("pipeda"), t.add("ca")), ("eu" === e || "gdpr" === e || e.startsWith("gdpr-")) && (t.add("gdpr"), t.add("eu")), ("apanzpa" === e || e.startsWith("apanzpa-") || "au" === e || "nz" === e) && t.add("apanzpa"), Array.from(t)
                },
                h = (a, e, t = []) => {
                    if (!e || "object" != typeof e) return;
                    const r = new Set([...g(a), ...t.map((a => String(a || "").trim().toLowerCase())).filter(Boolean)]);
                    for (const a of r) {
                        const t = e[a];
                        if (null != t) return t
                    }
                },
                m = (a, e) => {
                    const t = {
                        delay: "number" == typeof a ? .delay && Number.isFinite(a.delay) ? a.delay : 5,
                        pageScroll: !!a ? .pageScroll,
                        pageRefresh: !!a ? .pageRefresh
                    };
                    if (!e || "object" != typeof e) return t;
                    const r = { ...t
                    };
                    return Object.prototype.hasOwnProperty.call(e, "pageScroll") && (r.pageScroll = !!e.pageScroll), Object.prototype.hasOwnProperty.call(e, "pageRefresh") && (r.pageRefresh = !!e.pageRefresh), r
                }
        }
    }
]);
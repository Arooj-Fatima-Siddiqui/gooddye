"use strict";
(globalThis.webpackJsonpConsentmo = globalThis.webpackJsonpConsentmo || []).push([
    [872], {
        872(r, e, A) {
            A.r(e), A.d(e, {
                buildFallbackRegionKeys() {
                    return t.hk
                },
                isEuropeanRegion() {
                    return t.Q9
                },
                isTcfRecommendedCountry() {
                    return t.N
                },
                isVisitorInMerchantCookieRegions() {
                    return o
                },
                mapGeoLocationToRegion() {
                    return t.mI
                }
            });
            var t = A(5716);
            const a = ["gdpr-at", "gdpr-be", "gdpr-bg", "gdpr-cy", "gdpr-cz", "gdpr-de", "gdpr-dk", "gdpr-ee", "gdpr-es", "gdpr-fi", "gdpr-fr", "gdpr-gr", "gdpr-hr", "gdpr-hu", "gdpr-ie", "gdpr-it", "gdpr-lt", "gdpr-lu", "gdpr-lv", "gdpr-mt", "gdpr-nl", "gdpr-pl", "gdpr-pt", "gdpr-ro", "gdpr-se", "gdpr-si", "gdpr-sk"],
                p = ["gdpr-is", "gdpr-li", "gdpr-no", "gdpr-gb", "gdpr-ch"],
                n = new Set(["ccpa-cpra", "vcdpa", "cpa", "ctdpa", "ucpa", "fdbr", "ocpa", "tdpsa", "mcdpa", "dpdpa", "icdpa", "ndpa", "nhdpa", "njdpa", "tipa", "mncdpa", "modpa", "kcdpa", "in_icdpa", "ridtppa"]),
                N = {
                    ae: "uae",
                    in: "india",
                    jp: "appi",
                    br: "lgpd",
                    th: "pdpa",
                    za: "popia",
                    tr: "kvkk",
                    hk: "hong-kong",
                    mo: "macao-sar"
                },
                I = r => (r ? ? []).map((r => String(r).toLowerCase().trim())).filter(Boolean),
                i = r => I(r).some((r => r.startsWith("usa-") || n.has(r))),
                s = (r, e) => {
                    const A = r.toLowerCase();
                    return ("usa" === A || "us" === A) && i(e)
                };

            function o(r, e) {
                if ("1" === String(r.enable_all_countries ? ? "0") || 1 === r.enable_all_countries) return !0;
                const A = I(r.regions_tags);
                if (0 === A.length || A.includes("globally")) return !0;
                const n = new Set(A),
                    o = (0, t.mI)(e ? ? void 0),
                    d = (e ? .country ? ? "").trim().toUpperCase(),
                    E = d.toLowerCase();
                if ("US" === d && (r => {
                        const e = I(r);
                        return e.includes("usa") && !i(e)
                    })(A)) return !0;
                const S = (0, t.hk)(o, e ? .country);
                for (const r of S)
                    if (!s(r, A) && n.has(r.toLowerCase())) return !0;
                const C = r.geo_targeting ? ? {};
                for (const r of S) {
                    if (s(r, A)) continue;
                    const e = r.toLowerCase(),
                        t = C[r] ? ? C[e];
                    if (t && "d,not,s" !== t) return !0
                }
                if ((0, t.Q9)(o, d)) {
                    if (n.has(`gdpr-${E}`)) return !0;
                    if (n.has("gdpr") || n.has("tcf")) {
                        if (n.has(`gdpr-${E}`) || n.has("tcf")) return !0;
                        const r = `gdpr-${E}`;
                        if (a.every((r => n.has(r))) && p.includes(r)) return !0
                    }
                }
                if (E) {
                    const r = N[E] ? ? E;
                    if (n.has(E) || n.has(r)) return !0
                }
                return !1
            }
        },
        5716(r, e, A) {
            A.d(e, {
                N() {
                    return u
                },
                Q9() {
                    return O
                },
                hk() {
                    return R
                },
                mI() {
                    return C
                },
                u8() {
                    return c
                }
            });
            const t = new Set(["AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK", "IS", "LI", "NO", "GB", "CH", "AL", "AD", "BY", "BA", "MD", "MC", "ME", "MK", "RU", "SM", "RS", "UA", "VA", "XK", "AX", "FO", "GI", "GG", "IM", "JE", "SJ"]),
                a = new Set(["AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK", "IS", "LI", "NO", "GB", "CH"]),
                p = {
                    UK: "GB",
                    EL: "GR"
                },
                n = {
                    AUSTRIA: "AT",
                    BELGIUM: "BE",
                    BULGARIA: "BG",
                    CYPRUS: "CY",
                    CZECHIA: "CZ",
                    "CZECH REPUBLIC": "CZ",
                    GERMANY: "DE",
                    DENMARK: "DK",
                    ESTONIA: "EE",
                    SPAIN: "ES",
                    FINLAND: "FI",
                    FRANCE: "FR",
                    GREECE: "GR",
                    CROATIA: "HR",
                    HUNGARY: "HU",
                    IRELAND: "IE",
                    ITALY: "IT",
                    LITHUANIA: "LT",
                    LUXEMBOURG: "LU",
                    LATVIA: "LV",
                    MALTA: "MT",
                    NETHERLANDS: "NL",
                    POLAND: "PL",
                    PORTUGAL: "PT",
                    ROMANIA: "RO",
                    SWEDEN: "SE",
                    SLOVENIA: "SI",
                    SLOVAKIA: "SK",
                    ICELAND: "IS",
                    LIECHTENSTEIN: "LI",
                    NORWAY: "NO",
                    "UNITED KINGDOM": "GB",
                    "GREAT BRITAIN": "GB",
                    SWITZERLAND: "CH",
                    ALBANIA: "AL",
                    ANDORRA: "AD",
                    BELARUS: "BY",
                    "BOSNIA AND HERZEGOVINA": "BA",
                    BOSNIA: "BA",
                    MOLDOVA: "MD",
                    MONACO: "MC",
                    MONTENEGRO: "ME",
                    "NORTH MACEDONIA": "MK",
                    MACEDONIA: "MK",
                    RUSSIA: "RU",
                    "RUSSIAN FEDERATION": "RU",
                    "SAN MARINO": "SM",
                    SERBIA: "RS",
                    UKRAINE: "UA",
                    "VATICAN CITY": "VA",
                    VATICAN: "VA",
                    KOSOVO: "XK"
                },
                N = {
                    CA: "ccpa-cpra",
                    VA: "vcdpa",
                    CO: "cpa",
                    CT: "ctdpa",
                    UT: "ucpa",
                    FL: "fdbr",
                    OR: "ocpa",
                    TX: "tdpsa",
                    MT: "mcdpa",
                    DE: "dpdpa",
                    NJ: "njdpa",
                    IA: "icdpa",
                    NH: "nhdpa",
                    NE: "ndpa",
                    MN: "mncdpa",
                    TN: "tipa",
                    MD: "modpa",
                    KY: "kcdpa",
                    IN: "in_icdpa",
                    RI: "ridtppa"
                },
                I = (new Set(Object.values(N).map((r => r.toLowerCase()))), {
                    LAX: "CA",
                    SMF: "CA",
                    SAN: "CA",
                    SJC: "CA",
                    IAD: "VA",
                    RIC: "VA",
                    VIR: "VA",
                    DEN: "CO",
                    EWR: "CT"
                }),
                i = {
                    ALABAMA: "AL",
                    ALASKA: "AK",
                    ARIZONA: "AZ",
                    ARKANSAS: "AR",
                    CALIFORNIA: "CA",
                    COLORADO: "CO",
                    CONNECTICUT: "CT",
                    DELAWARE: "DE",
                    DISTRICT_OF_COLUMBIA: "DC",
                    FLORIDA: "FL",
                    GEORGIA: "GA",
                    HAWAII: "HI",
                    IDAHO: "ID",
                    ILLINOIS: "IL",
                    INDIANA: "IN",
                    IOWA: "IA",
                    KANSAS: "KS",
                    KENTUCKY: "KY",
                    LOUISIANA: "LA",
                    MAINE: "ME",
                    MARYLAND: "MD",
                    MASSACHUSETTS: "MA",
                    MICHIGAN: "MI",
                    MINNESOTA: "MN",
                    MISSISSIPPI: "MS",
                    MISSOURI: "MO",
                    MONTANA: "MT",
                    NEBRASKA: "NE",
                    NEVADA: "NV",
                    NEW_HAMPSHIRE: "NH",
                    NEW_JERSEY: "NJ",
                    NEW_MEXICO: "NM",
                    NEW_YORK: "NY",
                    NORTH_CAROLINA: "NC",
                    NORTH_DAKOTA: "ND",
                    OHIO: "OH",
                    OKLAHOMA: "OK",
                    OREGON: "OR",
                    PENNSYLVANIA: "PA",
                    RHODE_ISLAND: "RI",
                    SOUTH_CAROLINA: "SC",
                    SOUTH_DAKOTA: "SD",
                    TENNESSEE: "TN",
                    TEXAS: "TX",
                    UTAH: "UT",
                    VERMONT: "VT",
                    VIRGINIA: "VA",
                    WASHINGTON: "WA",
                    WEST_VIRGINIA: "WV",
                    WISCONSIN: "WI",
                    WYOMING: "WY"
                },
                s = {
                    AB: "pipeda-ab",
                    BC: "pipeda-bc",
                    MB: "pipeda-mb",
                    NB: "pipeda-nb",
                    NL: "pipeda-nl",
                    NS: "pipeda-ns",
                    NT: "pipeda-nt",
                    NU: "pipeda-nu",
                    ON: "pipeda-on",
                    PE: "pipeda-pe",
                    QC: "pipeda-qc",
                    SK: "pipeda-sk",
                    YT: "pipeda-yt"
                },
                o = (new Set(Object.values(s).map((r => r.toLowerCase()))), {
                    ALBERTA: "AB",
                    BRITISH_COLUMBIA: "BC",
                    MANITOBA: "MB",
                    NEW_BRUNSWICK: "NB",
                    NEWFOUNDLAND_AND_LABRADOR: "NL",
                    NOVA_SCOTIA: "NS",
                    NORTHWEST_TERRITORIES: "NT",
                    NUNAVUT: "NU",
                    ONTARIO: "ON",
                    PRINCE_EDWARD_ISLAND: "PE",
                    QUEBEC: "QC",
                    SASKATCHEWAN: "SK",
                    YUKON: "YT"
                }),
                d = {
                    AU: "apanzpa",
                    NZ: "apanzpa",
                    JP: "appi",
                    KR: "south-korea",
                    CN: "china",
                    HK: "hong-kong",
                    MO: "macao-sar",
                    SG: "singapore",
                    MY: "malaysia",
                    ID: "indonesia",
                    PH: "philippines",
                    TH: "pdpa",
                    IN: "india",
                    AE: "uae",
                    SA: "saudi-arabia",
                    ZA: "popia",
                    BR: "lgpd",
                    TR: "kvkk"
                },
                E = r => {
                    if (!r) return;
                    let e = r.trim().toUpperCase();
                    if (!e) return;
                    if (e = e.replace(/^US-/, ""), e = I[e] ? ? e, /^[A-Z]{2}$/.test(e)) return e;
                    const A = e.replace(/[.\s-]/g, "_");
                    return i[A]
                },
                S = r => {
                    if (!r) return;
                    let e = r.trim().toUpperCase();
                    if (!e) return;
                    if (e = e.replace(/^CA-/, ""), /^[A-Z]{2}$/.test(e) && s[e]) return e;
                    const A = e.replace(/[.\s-]/g, "_");
                    return o[A]
                },
                C = r => {
                    if (!r) return;
                    const e = (r => {
                        if (!r) return;
                        const e = r.trim().toUpperCase();
                        return e ? 2 === e.length ? p[e] ? ? e : n[e] || (p[e] ? ? e) : void 0
                    })(r.country);
                    if (e) {
                        if (t.has(e)) return `gdpr-${e.toLowerCase()}`;
                        if ("US" === e) {
                            const e = E(r.state) || E(r.regionCode);
                            return e ? N[e] || `usa-${e.toLowerCase()}` : "usa"
                        }
                        if ("CA" === e) {
                            const e = S(r.state) || S(r.regionCode);
                            if (e) {
                                const r = s[e];
                                if (r) return r
                            }
                            return "pipeda"
                        }
                        return d[e] || void 0
                    }
                },
                R = (r, e) => {
                    const A = new Set,
                        t = r ? .toLowerCase();
                    if (t && (A.add(t), t.startsWith("gdpr-") ? (A.add("gdpr"), A.add("eu")) : t.startsWith("pipeda-") ? (A.add("pipeda"), A.add("ca")) : t.startsWith("apanzpa-") && A.add("apanzpa")), e) {
                        const r = e.trim().toUpperCase(),
                            a = null != t && "usa" !== t && t.startsWith("usa-");
                        "US" !== r || a || A.add("usa")
                    }
                    if (e) {
                        const r = e.trim().toLowerCase();
                        r && A.add(r)
                    }
                    return A.add("globally"), Array.from(A)
                },
                O = (r, e) => {
                    if (r) {
                        const e = r.toLowerCase();
                        if ("gdpr" === e || e.startsWith("gdpr-")) return !0
                    }
                    if (e) {
                        const r = e.trim().toUpperCase();
                        if (r) {
                            if (t.has(r)) return !0;
                            const e = n[r];
                            if (e && t.has(e)) return !0
                        }
                    }
                    return !1
                },
                T = new Set(["AT", "BE", "BG", "HR", "CY", "CZ", "DE", "DK", "EE", "EL", "ES", "FI", "FR", "GB", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK", "AD", "GR", "NO", "IS", "LI", "CH", "YT", "RE", "FR-YT", "GI", "GIB", "NC", "NCL", "MC", "GG", "FO", "IM", "JE", "EU", "AL", "AX", "BA", "BY", "MD", "ME", "MK", "RS", "RU", "SJ", "SM", "UA", "VA", "XK", "UK"]),
                L = new Set(["GB", "UK", "CH"]),
                c = r => {
                    if (!r ? .trim()) return !1;
                    const e = r.trim().toUpperCase(),
                        A = p[e] ? ? e;
                    return !(!A || L.has(A)) && T.has(A)
                },
                u = (r, e) => {
                    if (r) {
                        const e = r.trim().toUpperCase();
                        if (e) {
                            let r;
                            return r = 2 === e.length ? p[e] ? ? e : n[e] || (p[e] ? ? e), a.has(r)
                        }
                    }
                    if (e) {
                        const r = e.toLowerCase();
                        if (r.startsWith("gdpr-") && 7 === r.length) {
                            const e = r.slice(5).toUpperCase(),
                                A = p[e] ? ? e;
                            return a.has(A)
                        }
                    }
                    return !1
                }
        }
    }
]);
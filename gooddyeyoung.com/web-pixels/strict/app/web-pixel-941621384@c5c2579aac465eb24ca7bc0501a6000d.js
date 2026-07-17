(() => {
    var j = Object.create;
    var E = Object.defineProperty;
    var tt = Object.getOwnPropertyDescriptor;
    var ot = Object.getOwnPropertyNames;
    var et = Object.getPrototypeOf,
        nt = Object.prototype.hasOwnProperty;
    var k = (n, r) => () => (n && (r = n(n = 0)), r);
    var w = (n, r) => () => (r || n((r = {
        exports: {}
    }).exports, r), r.exports);
    var rt = (n, r, t, o) => {
        if (r && typeof r == "object" || typeof r == "function")
            for (let e of ot(r)) !nt.call(n, e) && e !== t && E(n, e, {
                get: () => r[e],
                enumerable: !(o = tt(r, e)) || o.enumerable
            });
        return n
    };
    var F = (n, r, t) => (t = n != null ? j(et(n)) : {}, rt(r || !n || !n.__esModule ? E(t, "default", {
        value: n,
        enumerable: !0
    }) : t, n));
    var h = (n, r, t) => new Promise((o, e) => {
        var i = c => {
                try {
                    u(t.next(c))
                } catch (p) {
                    e(p)
                }
            },
            a = c => {
                try {
                    u(t.throw(c))
                } catch (p) {
                    e(p)
                }
            },
            u = c => c.done ? o(c.value) : Promise.resolve(c.value).then(i, a);
        u((t = t.apply(n, r)).next())
    });
    var W, U = k(() => {
        W = "WebPixel::Render"
    });
    var T, H = k(() => {
        U();
        T = n => shopify.extend(W, n)
    });
    var N = k(() => {
        H()
    });
    var V = k(() => {
        N()
    });
    var Q = w((dt, R) => {
        (function() {
            var n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
                r = {
                    rotl: function(t, o) {
                        return t << o | t >>> 32 - o
                    },
                    rotr: function(t, o) {
                        return t << 32 - o | t >>> o
                    },
                    endian: function(t) {
                        if (t.constructor == Number) return r.rotl(t, 8) & 16711935 | r.rotl(t, 24) & 4278255360;
                        for (var o = 0; o < t.length; o++) t[o] = r.endian(t[o]);
                        return t
                    },
                    randomBytes: function(t) {
                        for (var o = []; t > 0; t--) o.push(Math.floor(Math.random() * 256));
                        return o
                    },
                    bytesToWords: function(t) {
                        for (var o = [], e = 0, i = 0; e < t.length; e++, i += 8) o[i >>> 5] |= t[e] << 24 - i % 32;
                        return o
                    },
                    wordsToBytes: function(t) {
                        for (var o = [], e = 0; e < t.length * 32; e += 8) o.push(t[e >>> 5] >>> 24 - e % 32 & 255);
                        return o
                    },
                    bytesToHex: function(t) {
                        for (var o = [], e = 0; e < t.length; e++) o.push((t[e] >>> 4).toString(16)), o.push((t[e] & 15).toString(16));
                        return o.join("")
                    },
                    hexToBytes: function(t) {
                        for (var o = [], e = 0; e < t.length; e += 2) o.push(parseInt(t.substr(e, 2), 16));
                        return o
                    },
                    bytesToBase64: function(t) {
                        for (var o = [], e = 0; e < t.length; e += 3)
                            for (var i = t[e] << 16 | t[e + 1] << 8 | t[e + 2], a = 0; a < 4; a++) e * 8 + a * 6 <= t.length * 8 ? o.push(n.charAt(i >>> 6 * (3 - a) & 63)) : o.push("=");
                        return o.join("")
                    },
                    base64ToBytes: function(t) {
                        t = t.replace(/[^A-Z0-9+\/]/ig, "");
                        for (var o = [], e = 0, i = 0; e < t.length; i = ++e % 4) i != 0 && o.push((n.indexOf(t.charAt(e - 1)) & Math.pow(2, -2 * i + 8) - 1) << i * 2 | n.indexOf(t.charAt(e)) >>> 6 - i * 2);
                        return o
                    }
                };
            R.exports = r
        })()
    });
    var B = w((mt, q) => {
        var C = {
            utf8: {
                stringToBytes: function(n) {
                    return C.bin.stringToBytes(unescape(encodeURIComponent(n)))
                },
                bytesToString: function(n) {
                    return decodeURIComponent(escape(C.bin.bytesToString(n)))
                }
            },
            bin: {
                stringToBytes: function(n) {
                    for (var r = [], t = 0; t < n.length; t++) r.push(n.charCodeAt(t) & 255);
                    return r
                },
                bytesToString: function(n) {
                    for (var r = [], t = 0; t < n.length; t++) r.push(String.fromCharCode(n[t]));
                    return r.join("")
                }
            }
        };
        q.exports = C
    });
    var M = w((gt, L) => {
        (function() {
            var n = Q(),
                r = B().utf8,
                t = B().bin,
                o = function(i) {
                    i.constructor == String ? i = r.stringToBytes(i) : typeof Buffer != "undefined" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(i) ? i = Array.prototype.slice.call(i, 0) : Array.isArray(i) || (i = i.toString());
                    var a = n.bytesToWords(i),
                        u = i.length * 8,
                        c = [],
                        p = 1732584193,
                        s = -271733879,
                        f = -1732584194,
                        l = 271733878,
                        m = -1009589776;
                    a[u >> 5] |= 128 << 24 - u % 32, a[(u + 64 >>> 9 << 4) + 15] = u;
                    for (var g = 0; g < a.length; g += 16) {
                        for (var x = p, y = s, X = f, G = l, Z = m, d = 0; d < 80; d++) {
                            if (d < 16) c[d] = a[g + d];
                            else {
                                var D = c[d - 3] ^ c[d - 8] ^ c[d - 14] ^ c[d - 16];
                                c[d] = D << 1 | D >>> 31
                            }
                            var b = (p << 5 | p >>> 27) + m + (c[d] >>> 0) + (d < 20 ? (s & f | ~s & l) + 1518500249 : d < 40 ? (s ^ f ^ l) + 1859775393 : d < 60 ? (s & f | s & l | f & l) - 1894007588 : (s ^ f ^ l) - 899497514);
                            m = l, l = f, f = s << 30 | s >>> 2, s = p, p = b
                        }
                        p += x, s += y, f += X, l += G, m += Z
                    }
                    return [p, s, f, l, m]
                },
                e = function(i, a) {
                    var u = n.wordsToBytes(o(i));
                    return a && a.asBytes ? u : a && a.asString ? t.bytesToString(u) : n.bytesToHex(u)
                };
            e._blocksize = 16, e._digestsize = 20, L.exports = e
        })()
    });
    var P, I, Y = k(() => {
        P = "__apex_test__", I = (n, r) => h(null, null, function*() {
            let o = r.location.hostname.toLowerCase().split(".");
            for (let e = 1; e < o.length + 1; e++) {
                let i = o.slice(-e).join(".");
                if (yield n.cookie.set(P, `${P}; domain=.${i}; path=/`), yield n.cookie.get(P)) return yield n.cookie.set(P, `; domain=.${i}; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`), i
            }
        })
    });
    var O, _, v, S, A, z = k(() => {
        O = F(M());
        Y();
        _ = (n, r = "") => {
            let t = [];
            for (let o in n)
                if (n.hasOwnProperty(o)) {
                    let e;
                    n instanceof Array ? e = r ? `${r}[]` : "[]" : e = r ? `${r}'['${o}']'` : o;
                    let i = n[o];
                    i && t.push(i !== null && typeof i == "object" ? _(i, e) : `${encodeURIComponent(e)}=${encodeURIComponent(i)}`)
                }
            return t.join("&")
        }, v = (n, r, t, o, e, i = !1, a = !1) => {
            let {
                currencyCode: u,
                order: {
                    id: c
                },
                subtotalPrice: p,
                lineItems: s
            } = n.data.checkout, {
                title: f,
                referrer: l
            } = n.context.document, m = n.timestamp, {
                yotpoStoreId: g
            } = r, x = btoa(JSON.stringify({
                pixel_id: t
            })), y = c;
            return c != null && c.includes("gid://shopify/OrderIdentity/") && (y = c.replace("gid://shopify/OrderIdentity/", "")), i ? {
                cx: x,
                aid: "onsite_v2",
                e: "tr",
                duid: o,
                se_va: g,
                tr_id: y,
                tr_tt: p.amount,
                tr_cu: u
            } : a ? {
                cx: x,
                aid: "onsite_v3",
                e: "pv",
                duid: o,
                se_va: g,
                page: f,
                url: l
            } : {
                pixel: t,
                duid: o,
                source: e,
                v: "js-0.13.4",
                app_key: g,
                order_id: y,
                order_amount: p.amount.toFixed(2),
                order_currency: u,
                order_date: m
            }
        }, S = (n, r, t) => h(null, null, function*() {
            let o = yield n.cookie.get("yotpo_pixel");
            if (!o) {
                let e = crypto.randomUUID(),
                    i = `${e}; max-age=31536000; SameSite=Lax; path=/`;
                try {
                    let a = yield I(n, r);
                    if (!a) throw new Error("Root domain is empty...");
                    return yield n.cookie.set("yotpo_pixel", `${i}; domain=.${a}`), t && console.log("[Yotpo Analytics] Pixel cookie domain set to:", `.${a}`), e
                } catch (a) {
                    t && console.log("[Yotpo Analytics] Error setting pixel cookie domain:", a)
                }
                return yield n.cookie.set("yotpo_pixel", i), e
            }
            return o
        }), A = (n, r, t) => h(null, null, function*() {
            let o = new URL(r.location.href),
                e;
            try {
                e = yield I(n, r), t && console.log("[Yotpo Analytics] Root domain detected:", e)
            } catch (s) {
                e = void 0
            }
            let i = (0, O.default)((e || o.hostname) + "/").slice(0, 4),
                a = yield n.cookie.get(`_sp_id.${i}`);
            if (a) {
                let s = a.trim();
                if (s !== "") {
                    let f = s.indexOf("."),
                        l = f === -1 ? s : s.slice(0, f);
                    if (l !== "") return t && console.log("[Yotpo Analytics] DUID detected from root domain:", l), l
                }
            }
            let c = `_sp_id.${(0,O.default)(o.hostname+"/").slice(0,4)}`,
                p = yield n.cookie.get(c);
            return p ? (t && console.log("[Yotpo Analytics] DUID detected from full domain:", p.split(".")[0]), p.split(".")[0]) : (t && console.log("[Yotpo Analytics] DUID detection failed - empty value in cookie"), "")
        })
    });
    var K = w($ => {
        V();
        z();
        var J = n => {
            var r;
            return ((r = n.context.navigator) == null ? void 0 : r.userAgent) === "YOTPO"
        };
        T(({
            analytics: n,
            browser: r,
            settings: t
        }) => {
            n.subscribe("checkout_completed", o => h(null, null, function*() {
                let e = J(o),
                    i = yield S(r, o.context.window, e), a = yield A(r, o.context.window, e), u = (yield r.cookie.get("yotpo_source")) || "pixel_v2", c = v(o, t, i, a, u), p = v(o, t, i, a, u, !0), s = v(o, t, i, a, u, !1, !0), f = _(c), l = _(p), m = _(s), g = `https://api.yotpo.com/conversion_tracking?${f}`, x = `https://p.yotpoapi.com/i?${l}`, y = `https://p.yotpoapi.com/i?${m}`;
                r.sendBeacon(g, "{}").catch(() => {}), fetch(x, {
                    mode: "no-cors"
                }).catch(() => {}), fetch(y, {
                    mode: "no-cors"
                }).catch(() => {})
            })), n.subscribe("checkout_started", o => h(null, null, function*() {
                let e = J(o),
                    i = yield S(r, o.context.window, e), a = yield A(r, o.context.window, e), u = (yield r.cookie.get("yotpo_source")) || "pixel_v2", c = v(o, t, i, a, u, !1, !0), s = `https://p.yotpoapi.com/i?${_(c)}`;
                fetch(s, {
                    mode: "no-cors"
                }).catch(() => {})
            }))
        })
    });
    var Ct = F(K());
})();
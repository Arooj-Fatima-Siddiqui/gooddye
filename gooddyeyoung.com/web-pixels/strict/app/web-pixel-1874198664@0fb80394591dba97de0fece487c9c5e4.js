(() => {
    var F = Object.create;
    var u = Object.defineProperty;
    var I = Object.getOwnPropertyDescriptor;
    var R = Object.getOwnPropertyNames;
    var D = Object.getPrototypeOf,
        K = Object.prototype.hasOwnProperty;
    var L = (i, t, e) => t in i ? u(i, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e
    }) : i[t] = e;
    var g = (i, t) => () => (i && (t = i(i = 0)), t);
    var X = (i, t) => () => (t || i((t = {
        exports: {}
    }).exports, t), t.exports);
    var z = (i, t, e, s) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let r of R(t)) !K.call(i, r) && r !== e && u(i, r, {
                get: () => t[r],
                enumerable: !(s = I(t, r)) || s.enumerable
            });
        return i
    };
    var W = (i, t, e) => (e = i != null ? F(D(i)) : {}, z(t || !i || !i.__esModule ? u(e, "default", {
        value: i,
        enumerable: !0
    }) : e, i));
    var l = (i, t, e) => L(i, typeof t != "symbol" ? t + "" : t, e);
    var o = (i, t, e) => new Promise((s, r) => {
        var a = c => {
                try {
                    h(e.next(c))
                } catch (d) {
                    r(d)
                }
            },
            n = c => {
                try {
                    h(e.throw(c))
                } catch (d) {
                    r(d)
                }
            },
            h = c => c.done ? s(c.value) : Promise.resolve(c.value).then(a, n);
        h((e = e.apply(i, t)).next())
    });
    var k, C = g(() => {
        k = "WebPixel::Render"
    });
    var p, v = g(() => {
        C();
        p = i => shopify.extend(k, i)
    });
    var x = g(() => {
        v()
    });
    var A = g(() => {
        x()
    });
    var w, T, b = g(() => {
        w = class {
            constructor(t, e) {
                l(this, "prefix", "rfsn_v4_");
                this.storage = t, this.prefix = "Refersion Logger: ", e.has("rfsn_v4_dbg") && this.storage.set("dbg_mode_on", e.get("rfsn_v4_dbg") === "true")
            }
            log(t, e) {
                return o(this, null, function*() {
                    (yield this.storage.get("dbg_mode_on")) === "true" && (e ? console.log(this.prefix + t, e) : console.log(this.prefix + t))
                })
            }
            error(t, e) {
                return o(this, null, function*() {
                    (yield this.storage.get("dbg_mode_on")) === "true" && (e ? console.error(this.prefix + t, e) : console.error(this.prefix + t))
                })
            }
        }, T = w
    });
    var _, S, N = g(() => {
        _ = class {
            constructor({
                apiUrl: t,
                publicKey: e
            }, s) {
                this.apiUrl = t, this.publicKey = e, this.logger = s
            }
            postToApi(t, e) {
                return o(this, null, function*() {
                    this.logger.log("posting to " + t);
                    let r = yield(yield fetch(this.apiUrl + t, {
                        method: "POST",
                        headers: {
                            "Content-type": "application/json",
                            Key: this.publicKey
                        },
                        body: JSON.stringify(e)
                    })).json();
                    if (this.logger.log(t + " response", r), r.toString() === "error") throw this.logger.error("error posting to " + t, r), new Error('Received "error" from ' + t);
                    return r
                })
            }
        }, S = _
    });
    var m, E, O = g(() => {
        m = class {
            constructor(t) {
                l(this, "prefix", "rfsn_v4_");
                this.storage = t
            }
            get(t) {
                return o(this, null, function*() {
                    return this.storage.getItem(this.prefix + t)
                })
            }
            getNonPrefixed(t) {
                return o(this, null, function*() {
                    return this.storage.getItem(t)
                })
            }
            set(t, e) {
                return o(this, null, function*() {
                    return this.storage.setItem(this.prefix + t, e)
                })
            }
        }, E = m
    });
    var y, P, J = g(() => {
        b();
        N();
        O();
        y = class {
            constructor({
                apiUrl: t,
                publicKey: e
            }, {
                localStorage: s
            }, r) {
                let a = r.context.document.location;
                this.params = new URLSearchParams(a.search), this.storage = new E(s, this.params), this.logger = new T(this.storage, this.params), this.rest = new S({
                    apiUrl: t,
                    publicKey: e
                }, this.logger), this.apiUrl = t, this.publicKey = e, this.currentUrl = a == null ? void 0 : a.href, this.creative = this.params.get("creative_id"), this.subid = this.params.get("subid"), this.userAgent = r.context.navigator.userAgent, this.referrer = r.context.document.referrer, this.test = this.params.get("rf_test") || 0
            }
            init() {
                return o(this, null, function*() {
                    if (yield this.logger.log("initializing", this), this.id = yield this.storage.get("id"), !this.id) {
                        yield this.logger.log("getting new id");
                        let {
                            id: t
                        } = yield this.rest.postToApi("/start", {});
                        this.storage.set("id", t), this.id = t
                    }
                    yield this.logger.log("id", this.id)
                })
            }
            sendCurrentCart(t) {
                return o(this, null, function*() {
                    return yield this.logger.log("sending current cart", t), yield this.logger.log("sending with aid:", yield this.storage.get("aid")), yield this.rest.postToApi("/checkout", {
                        aid: yield this.storage.get("aid"), cart_type: "rfsn_v4_tracking", checkout_id: Array.isArray(t) ? t : [t], cs: yield this.storage.get("cs"), id: yield this.storage.get("id"), url: this.currentUrl
                    })
                })
            }
            getCartFromCookie() {
                return o(this, null, function*() {
                    let t = yield this.storage.getNonPrefixed("__ui");
                    if (!t) return yield this.logger.log("no __ui value found"), null;
                    let e = JSON.parse(t);
                    try {
                        if (e[0] && e[0][0] && e[0][0].checkoutSessionIdentifier) return yield this.logger.log("cart found", e[0][0].checkoutSessionIdentifier), e[0][0].checkoutSessionIdentifier
                    } catch (s) {
                        yield this.logger.error("error parsing cart", e)
                    }
                    return null
                })
            }
            checkCartFreshness(t, e) {
                return o(this, null, function*() {
                    var a, n;
                    let s = (n = (a = t.data) == null ? void 0 : a.cart) == null ? void 0 : n.id;
                    if (!s && !s) {
                        yield this.logger.log("no cart found");
                        return
                    }
                    let r = yield this.getCartFromCookie(e);
                    r && (yield this.sendACart(r)), yield this.sendACart(s)
                })
            }
            sendACart(t) {
                return o(this, null, function*() {
                    yield this.logger.log("should we send cart", t);
                    let e = yield this.storage.get("sentTokensArr"), s = e ? JSON.parse(e) : [], r = yield this.storage.get("current_cart");
                    if (yield this.storage.set("current_cart", t), t !== r && !s.includes(t)) {
                        this.logger.log("cart is stale, updating");
                        try {
                            s.push(t), yield this.storage.set("sentTokensArr", JSON.stringify(s)), yield this.sendCurrentCart(s)
                        } catch (a) {
                            yield this.logger.log("error", a)
                        }
                    }
                })
            }
            registerClick(t, e) {
                return o(this, null, function*() {
                    yield this.logger.log("registering click for affiliate ", t, e);
                    let s = yield this.rest.postToApi("/affiliate_click", {
                        id: this.id,
                        aid: t,
                        cart_type: "rfsn_v4_tracking",
                        url: this.currentUrl,
                        cs: e,
                        creative: this.creative,
                        ua: this.userAgent,
                        test: this.test,
                        subid: this.subid,
                        referrer: this.referrer
                    });
                    return yield this.logger.log("click result", s), s
                })
            }
            checkForAffiliate() {
                return o(this, null, function*() {
                    let t = this.params.get("rfsn"),
                        e = yield this.storage.get("aid"), s = yield this.storage.get("cs");
                    if (!t && !e) {
                        yield this.logger.log("no affiliate id found");
                        return
                    }
                    if (!t) {
                        yield this.logger.log("continuing with stored affiliate id " + e);
                        return
                    }
                    let r = (t == null ? void 0 : t.split(".")) || [];
                    if (r.length < 2) {
                        yield this.logger.error("invalid affiliate id", t);
                        return
                    }
                    if (!r[0] && !e || !r[1] && !s) {
                        yield this.logger.log("no affiliate id found");
                        return
                    }
                    if (r.length === 3) {
                        yield this.logger.log("found creative id", r[2]);
                        let [, , a] = r;
                        this.creative = a
                    }
                    if (t && t !== e) {
                        yield this.logger.log("sending affiliate click event");
                        try {
                            yield this.registerClick(r[0], r[1])
                        } catch (h) {
                            yield this.logger.error("error calling affiliate click, trying one more time", h), yield this.registerClick(r[0], r[1])
                        }
                        yield this.storage.set("aid", r[0]), yield this.storage.set("cs", r[1]);
                        let a = yield this.storage.get("sentTokensArr"), n = a ? JSON.parse(a) : [];
                        n.length > 0 ? yield this.sendCurrentCart(n): yield this.logger.log("no carts to send")
                    }
                })
            }
        }, P = y
    });
    var U = X(f => {
        A();
        J();
        p(r => o(null, [r], function*({
            analytics: i,
            browser: t,
            settings: e,
            init: s
        }) {
            let a = new P(e, t, s);
            yield a.init(), i.subscribe("page_viewed", () => o(null, null, function*() {
                yield a.checkForAffiliate(), yield a.checkCartFreshness(s, t)
            })), i.subscribe("product_added_to_cart", () => o(null, null, function*() {
                let n = yield t.cookie.get("cart");
                yield a.logger.log("product_added_to_cart", n), yield a.sendACart(n.split("?key=")[0])
            }))
        }))
    });
    var ft = W(U());
})();
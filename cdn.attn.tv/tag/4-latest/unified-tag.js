window.__attn_loaded_via_cloudflare = true;
! function() {
    'use strict';

    function e(t) {
        return e = 'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator ? function(e) {
            return typeof e
        } : function(e) {
            return e && 'function' == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? 'symbol' : typeof e
        }, e(t)
    }
    var t = function() {
        return t = Object.assign || function(e) {
            for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e
        }, t.apply(this, arguments)
    };

    function n(e, t, n, r) {
        return new(n || (n = Promise))((function(t, i) {
            function a(e) {
                try {
                    c(r.next(e))
                } catch (e) {
                    i(e)
                }
            }

            function o(e) {
                try {
                    c(r.throw(e))
                } catch (e) {
                    i(e)
                }
            }

            function c(e) {
                var r;
                e.done ? t(e.value) : (r = e.value, r instanceof n ? r : new n((function(e) {
                    e(r)
                }))).then(a, o)
            }
            c((r = r.apply(e, [])).next())
        }))
    }

    function r(e, t) {
        var n, r, i, a, o = {
            label: 0,
            sent: function() {
                if (1 & i[0]) throw i[1];
                return i[1]
            },
            trys: [],
            ops: []
        };
        return a = {
            next: c(0),
            throw: c(1),
            return: c(2)
        }, 'function' == typeof Symbol && (a[Symbol.iterator] = function() {
            return this
        }), a;

        function c(c) {
            return function(u) {
                return function(c) {
                    if (n) throw new TypeError('Generator is already executing.');
                    for (; a && (a = 0, c[0] && (o = 0)), o;) try {
                        if (n = 1, r && (i = 2 & c[0] ? r.return : c[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, c[1])).done) return i;
                        switch (r = 0, i && (c = [2 & c[0], i.value]), c[0]) {
                            case 0:
                            case 1:
                                i = c;
                                break;
                            case 4:
                                return o.label++, {
                                    value: c[1],
                                    done: !1
                                };
                            case 5:
                                o.label++, r = c[1], c = [0];
                                continue;
                            case 7:
                                c = o.ops.pop(), o.trys.pop();
                                continue;
                            default:
                                if (!(i = o.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== c[0] && 2 !== c[0])) {
                                    o = 0;
                                    continue
                                }
                                if (3 === c[0] && (!i || c[1] > i[0] && c[1] < i[3])) {
                                    o.label = c[1];
                                    break
                                }
                                if (6 === c[0] && o.label < i[1]) {
                                    o.label = i[1], i = c;
                                    break
                                }
                                if (i && o.label < i[2]) {
                                    o.label = i[2], o.ops.push(c);
                                    break
                                }
                                i[2] && o.ops.pop(), o.trys.pop();
                                continue
                        }
                        c = t.call(e, o)
                    } catch (e) {
                        c = [6, e], r = 0
                    } finally {
                        n = i = 0
                    }
                    if (5 & c[0]) throw c[1];
                    return {
                        value: c[0] ? c[1] : void 0,
                        done: !0
                    }
                }([c, u])
            }
        }
    }

    function i(e, t, n) {
        for (var r, i = 0, a = t.length; i < a; i++) !r && i in t || (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
        return e.concat(r || Array.prototype.slice.call(t))
    }
    const a = 'attn-waitlist-trigger-btn',
        o = 'attn-waitlist-trigger',
        c = 'attn-waitlist-eligibility',
        u = 'data-bis-opt-ins';

    function s() {
        return document.getElementById(a)
    }

    function d(e, t) {
        const n = s() ? ? function() {
                const e = document.createElement('button');
                return e.id = a, e.type = 'button', e
            }(),
            {
                text: r,
                classList: i,
                alignment: o,
                enrolledText: c
            } = e.settings;
        n.innerText = r, n.setAttribute('data-enabled-text', r), n.setAttribute('data-disabled-text', c), n.setAttribute('data-signup-complete', `${t}`), n.classList.add(...i.split(','));
        const u = f();
        return u && (u.style.textAlign = o), n
    }

    function l(e) {
        const t = e.getAttribute('data-disabled-text');
        t && (e.disabled = !0, e.innerText = t)
    }

    function f() {
        return document.getElementById(o)
    }

    function v() {
        return document.getElementById(c)
    }

    function p(e) {
        e.removeAttribute('data-product-id'), e.removeAttribute('data-variant-id'), e.style.display = 'none'
    }

    function m({
        productId: e,
        variantId: t
    }) {
        return `${e}:${t}`
    }

    function g() {
        const e = f();
        return e ? e.getAttribute(u) ? .split(',') ? ? [] : []
    }
    const y = 'attn-inline-price-trigger-btn',
        _ = 'attn-inline-price-trigger';

    function h() {
        return document.getElementById(y)
    }

    function E(e) {
        const t = h() ? ? function() {
                const e = document.createElement('button');
                return e.id = y, e.type = 'button', e
            }(),
            {
                beforeOfferText: n,
                offer: r,
                afterOfferText: i,
                classList: a,
                alignment: o
            } = e.settings,
            c = C();
        c && (c.style.textAlign = o);
        let u = 'Get it for a discount if you sign up for texts';
        const s = c ? .getAttribute('data-product-price');
        if (s && !isNaN(Number(s))) {
            u = [n, function(e, t) {
                const n = t.replace(/\W/g, '');
                if (t.includes('%')) {
                    const t = (e * (1 - Number(n) / 100)).toFixed(2);
                    return t.endsWith('00') ? ['$', Math.round(Number(t))].join('') : ['$', t].join('')
                }
                return t.includes('$') ? ['$', e - Number(n)].join('') : t
            }(Number(s), r), i].join(' ')
        }
        return t.innerText = u, t.setAttribute('data-enabled-text', u), t.classList.add(...a.split(',')), t
    }

    function C() {
        return document.getElementById(_)
    }

    function I(e) {
        e.removeAttribute('data-product-price'), e.style.display = 'none'
    }
    var w = (e => (e.TagCoreLoaded = 'attn.tag-core.loaded', e.TagCreativesLoaded = 'attn.tag-creatives.loaded', e.FetchCreativesStart = 'attn.fetch-creatives.start', e.FetchCreativesEnd = 'attn.fetch-creatives.end', e))(w || {});

    function b(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default') ? e.default : e
    }
    var A, T = {
        exports: {}
    };
    A = function() {
        function e() {
            for (var e = 0, t = {}; e < arguments.length; e++) {
                var n = arguments[e];
                for (var r in n) t[r] = n[r]
            }
            return t
        }

        function t(e) {
            return e.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent)
        }
        return function n(r) {
            function i() {}

            function a(t, n, a) {
                if ('undefined' != typeof document) {
                    'number' == typeof(a = e({
                        path: '/'
                    }, i.defaults, a)).expires && (a.expires = new Date(1 * new Date + 864e5 * a.expires)), a.expires = a.expires ? a.expires.toUTCString() : '';
                    try {
                        var o = JSON.stringify(n);
                        /^[\{\[]/.test(o) && (n = o)
                    } catch (e) {}
                    n = r.write ? r.write(n, t) : encodeURIComponent(String(n)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent), t = encodeURIComponent(String(t)).replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent).replace(/[\(\)]/g, escape);
                    var c = '';
                    for (var u in a) a[u] && (c += '; ' + u, !0 !== a[u] && (c += '=' + a[u].split(';')[0]));
                    return document.cookie = t + '=' + n + c
                }
            }

            function o(e, n) {
                if ('undefined' != typeof document) {
                    for (var i = {}, a = document.cookie ? document.cookie.split('; ') : [], o = 0; o < a.length; o++) {
                        var c = a[o].split('='),
                            u = c.slice(1).join('=');
                        n || '"' !== u.charAt(0) || (u = u.slice(1, -1));
                        try {
                            var s = t(c[0]);
                            if (u = (r.read || r)(u, s) || t(u), n) try {
                                u = JSON.parse(u)
                            } catch (e) {}
                            if (i[s] = u, e === s) break
                        } catch (e) {}
                    }
                    return e ? i[e] : i
                }
            }
            return i.set = a, i.get = function(e) {
                return o(e, !1)
            }, i.getJSON = function(e) {
                return o(e, !0)
            }, i.remove = function(t, n) {
                a(t, '', e(n, {
                    expires: -1
                }))
            }, i.defaults = {}, i.withConverter = n, i
        }((function() {}))
    }, T.exports = A();
    const S = b(T.exports);

    function O(e) {
        return S.get(e)
    }
    window.__attentive_cfg ? .cxd;
    const L = 390;

    function N(e, t, n) {
        const r = {
                secure: window.location.protocol.includes('https'),
                ...n,
                expires: R(n ? .expires)
            },
            i = function(e) {
                const t = e.replace(/^www\./, ''),
                    n = t.split('.');
                if (n.length >= 3) {
                    const e = n.slice(-2).join('.');
                    if (['co.uk', 'com.au', 'co.nz', 'co.za', 'com.br', 'com.mx', 'co.jp', 'co.in', 'co.il', 'co.kr', 'uk.com', 'myshopify.com', 'gap.com', 'vercel.app'].includes(e)) return '.' + n.slice(-3).join('.')
                }
                return n.length >= 2 ? '.' + n.slice(-2).join('.') : '.' + t
            }(window.location.hostname);
        return r.domain = i, P(e), S.set(e, t, r)
    }

    function P(e, t) {
        S.remove(e, t)
    }

    function R(e) {
        if (!e) return L;
        if (e instanceof Date) {
            return e < new Date(Date.now() + 864e5 * L) ? e : L
        }
        return Math.min(L, e)
    }
    const k = '2026.07.2',
        D = '/events.attentivemobile.com/e',
        B = '/events.attentivemobile.com',
        x = '7b762ab254c',
        M = '0',
        U = '1',
        F = '2',
        H = '3',
        V = '6',
        j = '9',
        G = '10',
        q = '11',
        Y = '12',
        $ = 'fb',
        W = 'ga',
        K = 't0',
        J = 'np',
        X = 'spp',
        z = 'wct',
        Z = 'mgt',
        Q = 'gtag',
        ee = 'jlda',
        te = 'ds',
        ne = 'mv',
        re = 'vv',
        ie = 'x',
        ae = 'i',
        oe = 'r',
        ce = 'm',
        ue = 'FOCUS_OUT_SCRAPER_EVENT_SOURCE',
        se = 'trg',
        de = 'enr',
        le = 'trn',
        fe = 'id',
        ve = 'pth',
        pe = 'pt',
        me = 'es',
        ge = 'mp',
        ye = 'ev',
        _e = 'ep',
        he = 'e2p',
        Ee = 'a',
        Ce = 'mu',
        Ie = 'mt',
        we = 'rgx',
        be = 'tms',
        Ae = 'csk',
        Te = 's',
        Se = 'ws',
        Oe = 'atr',
        Le = 'prop',
        Ne = 'ro',
        Pe = 'cnd',
        Re = 'qp',
        ke = 'vidc',
        De = 'esit',
        Be = 'c',
        xe = 'ceid',
        Me = 'tcv',
        Ue = 't',
        Fe = 'lt',
        He = 'pd',
        Ve = 'v',
        je = 'u',
        Ge = 'mfbc',
        qe = 'mfbp',
        Ye = 'mcns',
        $e = 'tc',
        We = 'ane',
        Ke = 'sqp',
        Je = 'idc',
        Xe = 'sbc',
        ze = 'dae',
        Ze = 'swp',
        Qe = 'swpl',
        et = 'swpm',
        tt = 'swpmpid',
        nt = 'epp',
        rt = 'eat',
        it = 'ses',
        at = '@_@',
        ot = 'vid',
        ct = 'ust',
        ut = 'tga',
        st = 'pd',
        dt = 'snd',
        lt = 'cu',
        ft = 'c',
        vt = 'v',
        pt = 'd',
        mt = 'p',
        gt = 'e',
        yt = 'o',
        _t = 'oc',
        ht = 't',
        Et = 'r',
        Ct = 'l',
        It = 's',
        wt = 'idn',
        bt = 'sa',
        At = 'mpf',
        Tt = ['Add to cart', 'Add to Bag', 'Buy Now', 'Add', '#addToCart', '#add-to-cart', '#AddToCart', 'Order Now', 'Buy it now', '.product__add-to-cart', '[name="add"]', '[data-label="Add to Cart"]', '[data-add-to-cart]', '#addToCartBtn', '[value="Add to Bag"]', '[value="Add to Cart"]', '[value="Add to Order"]'],
        St = [
            ['2', '3', '4', '5'],
            ['C0002', 'C0003', 'C0004', 'C0005']
        ],
        Ot = 'emc',
        Lt = 'mpid',
        Nt = 'tac';
    var Pt = (e => (e.Click = 'click', e.DataLayer = 'datalayer', e.OrderConfirmedPage = 'order confirmed page', e.OrderConfirmedIdentifiersV2 = 'order confirmed identifiers v2', e))(Pt || {}),
        Rt = (e => (e.OrderConfirmedIdentifiers = 'order confirmed identifiers', e))(Rt || {}),
        kt = (e => (e.ADD_TO_CART_TRIGGER = 'AddToCartTrigger', e.DATA_LAYER_FOR_ADD_TO_CART = 'DataLayerForAddToCart', e.DATA_LAYER_FOR_ALL_EVENTS = 'DataLayerForAllEvents', e.DATA_LAYER_FOR_PRODUCT_VIEW = 'DataLayerForProductView', e.DATA_LAYER_FOR_PURCHASE = 'DataLayerForPurchase', e.PURCHASE_PII_ENRICHER = 'PurchasePIIEnricher', e.SORT_ACTION_TRIGGER = 'SortActionTrigger', e))(kt || {});
    Pt.Click, kt.ADD_TO_CART_TRIGGER, kt.SORT_ACTION_TRIGGER, Pt.DataLayer, kt.DATA_LAYER_FOR_ADD_TO_CART, kt.DATA_LAYER_FOR_ALL_EVENTS, kt.DATA_LAYER_FOR_PRODUCT_VIEW, kt.DATA_LAYER_FOR_PURCHASE, Pt.OrderConfirmedPage, Pt.OrderConfirmedIdentifiersV2, kt.PURCHASE_PII_ENRICHER, Rt.OrderConfirmedIdentifiers;
    const Dt = {
        [Pt.Click]: [],
        [Pt.DataLayer]: [],
        [Pt.OrderConfirmedPage]: [],
        [Pt.OrderConfirmedIdentifiersV2]: [mt, _t],
        [Rt.OrderConfirmedIdentifiers]: []
    };
    const Bt = 'attn_d0x0b_tac';
    const xt = 'co',
        Mt = 'uo',
        Ut = 'ma',
        Ft = 'in';

    function Ht(e) {
        return null != e && 'object' == typeof e && null != e.val
    }
    const Vt = {};

    function jt(e, t) {
        const n = {
            errorCode: e,
            message: t.message,
            name: t.name,
            errorStack: t.stack
        };
        if (Vt[e] && Vt[e].message === t.message && Vt[e].name === t.name) return null;
        Vt[e] = n;
        const r = function(e) {
                return Object.entries(e).reduce(((e, [t, n]) => (Ht(n) ? Ht(n) && !n[Ft] && e.push(`${t}=${encodeURIComponent(n.val)}`) : 'object' == typeof n && null != n ? e.push(`${t}=${encodeURIComponent(JSON.stringify(n))}`) : 'string' != typeof n && 'number' != typeof n && 'boolean' != typeof n || e.push(`${t}=${encodeURIComponent(n)}`), e)), []).join('&')
            }({ ...n,
                [Ue]: gt,
                [Ve]: k
            }),
            i = `${D}?${r}`,
            a = new Image(1, 1);
        return a.src = i, a
    }
    const Gt = {
            listrak: 'eKey',
            salesforce: 'SubKey',
            movable_ink: 'mi_u',
            ometria: 'omID',
            responsys: 'rysid',
            emarsys: 'em_uid',
            emarsys_sc: 'sc_uid',
            adobe_campaign: 'hccid',
            cheetah: 'huid',
            bluecore: 'obem',
            bluecore_bem: 'bem_key',
            iterable: 'itblid'
        },
        qt = 0,
        Yt = 1,
        $t = 2,
        Wt = 6,
        Kt = 7,
        Jt = 8,
        Xt = 9,
        zt = 10,
        Zt = 11,
        Qt = 12,
        en = 13,
        tn = 'edgetag_user_id',
        nn = '__attn_eat_id';

    function rn(e = []) {
        const t = {
                vendor: qt,
                id: window.ShopifyAnalytics ? .meta ? .page ? .customerId ? ? null
            },
            n = {
                vendor: Yt,
                id: new URLSearchParams(window.location.search).get('utm_klaviyo_id') ? ? null
            };
        let r = null,
            i = null;
        try {
            const e = new URLSearchParams(window.location.search);
            r = e.get('sfmc_id') ? ? e.get('sfmc_sub') ? ? e.get('sfmc_s') ? ? null, i = e.get('cordial_id') ? ? null
        } catch (e) {}
        const a = {
                vendor: zt,
                id: r
            },
            o = {
                vendor: Zt,
                id: i
            },
            c = [t, n, {
                vendor: $t,
                id: O('__attentive_client_user_id') ? ? null
            }, {
                vendor: Kt,
                id: window.triggermail ? .persist ? .read_prop('distinct_id') ? ? O('__attentive_bluecore_id') ? ? null
            }, {
                vendor: Jt,
                id: O('_shopify_y') ? ? null
            }, {
                vendor: Xt,
                id: O('__cq_uuid') ? ? null
            }, a, o, {
                vendor: Qt,
                id: O(nn) ? ? null
            }];
        try {
            const e = new URLSearchParams(window.location.search);
            Object.entries(Gt).forEach((([t, n]) => {
                const r = e.get(n);
                r && c.push({
                    vendor: en,
                    id: r,
                    name: t
                })
            }))
        } catch (e) {}
        const u = O('__attentive_custom_ids');
        if (u) {
            JSON.parse(u).forEach((e => {
                c.push({
                    vendor: Wt,
                    name: e.name,
                    id: e.value
                })
            }))
        }
        const s = {
            vendor: Wt,
            id: window.edgetag ? .('getUserId') ? ? null,
            name: tn
        };
        s.id && c.push(s);
        const d = c.filter((t => t.id && e.includes(t.vendor)));
        return d.length ? d : null
    }
    const an = /[\s|()-]/g,
        on = /^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/,
        cn = /^(((\+44\s?\d{4}|\(?0\d{4}\)?)\s?\d{3}\s?\d{3})|((\+44\s?\d{3}|\(?0\d{3}\)?)\s?\d{3}\s?\d{4})|((\+44\s?\d{2}|\(?0\d{2}\)?)\s?\d{4}\s?\d{4}))(\s?#(\d{4}|\d{3}))?$/,
        un = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*)@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:+))/,
        sn = /[^.\d]/g,
        dn = /\.(.*?\d*)/g,
        ln = /^[.,]|[.,]$|\s/g,
        fn = (e, t = !1) => {
            if ('string' != typeof e) return e;
            const n = e.replace(an, ''),
                r = on.test(n),
                i = cn.test(n);
            return r ? n : i ? function(e) {
                return '0' === e[0] ? e.substring(1) : '+44' === e.substring(0, 3) ? e.substring(3) : e
            }(n) : t ? null : e.replace(sn, '')
        },
        vn = e => {
            const t = pn(e);
            return un.test(t) ? e : null
        },
        pn = e => e.replace(ln, ''),
        mn = e => {
            if ('string' != typeof e) return e;
            let t = e.replace(sn, '');
            const n = t.indexOf('.');
            return n >= 0 && (t = t.substring(0, n + 3)), t
        },
        gn = e => 'string' != typeof e ? e : e.replace(sn, '').replace(dn, ''),
        yn = e => 'string' != typeof e ? e : e.replace('\n', '').trim(),
        _n = e => {
            if ('string' != typeof e) return e;
            const t = e.indexOf('#');
            return (-1 === t ? e : e.substring(t + 1)).trim()
        },
        hn = e => {
            try {
                return new URL(function(e) {
                    /(^\/\/).*/.test(e) && (e = 'https:' + e);
                    return e
                }(e)).href
            } catch {
                return e
            }
        };
    const En = /[\s\u00A0\u202F']/g,
        Cn = /[^\d.,-]/g,
        In = /\d[\d\s\u00A0\u202F'.,]*\s*[-–—]\s*[$€£¥A-Za-z]*\s*\d/,
        wn = /([.,:])-\s*[^\d]*$/;

    function bn(e, {
        epp: t = !1,
        kind: n = 'auto'
    } = {}) {
        if ('number' == typeof e) return e;
        const r = String(e);
        if (!t) return mn(r);
        if (function(e) {
                return In.test(e)
            }(r)) return mn(r);
        if ('normalized-major' === n) return r;
        const i = function(e) {
                return e.replace(wn, '')
            }(r),
            a = i.trim().replace(En, '').replace(Cn, '');
        if (!a) return a;
        if ('raw-minor' === n) return a;
        const o = function(e) {
            const t = e.lastIndexOf(','),
                n = e.lastIndexOf('.'),
                r = -1 !== t,
                i = -1 !== n;
            if (!r && !i) return e;
            if (r && i) {
                const r = t > n ? ',' : '.';
                return An(e, r, ',' === r ? '.' : ',')
            }
            const a = r ? ',' : '.',
                o = e.lastIndexOf(a),
                c = e.length - o - 1;
            if (1 === c || 2 === c) return An(e, a);
            if (3 === c) return e.split(a).join('');
            return null
        }(a);
        return o ? ? a
    }

    function An(e, t, n) {
        const r = n ? e.split(n).join('') : e,
            i = r.split(t);
        if (1 === i.length) return r;
        const a = i.pop() ? ? '';
        return `${i.join('')}.${a}`
    }

    function Tn(e) {
        return (t, n, r) => {
            const i = e[n.type];
            'function' == typeof i && i(t, n, r)
        }
    }
    const Sn = function() {
            const e = '_-_';
            try {
                return sessionStorage.setItem(e, e), sessionStorage.removeItem(e), !0
            } catch (e) {
                return !1
            }
        }(),
        On = function() {
            const e = '_-_';
            try {
                return localStorage.setItem(e, e), localStorage.removeItem(e), !0
            } catch (e) {
                return !1
            }
        }();

    function Ln() {
        let e = Date.now() + performance.now();
        return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, (t => {
            const n = (e + 16 * Math.random()) % 16 | 0;
            return e = Math.floor(e / 16), ('x' === t ? n : 3 & n | 8).toString(16)
        }))
    }

    function Nn(e) {
        return /^[0-9a-fA-F]{32}$/.test(e)
    }
    const Pn = {
        shopify: {
            evaluateEligibility: function(e) {
                try {
                    const {
                        variantId: t
                    } = e, n = function() {
                        try {
                            const e = v() ? .innerHTML;
                            return JSON.parse(e || '')
                        } catch (e) {
                            return
                        }
                    }();
                    return !!n ? .[t]
                } catch (e) {
                    return !1
                }
            }
        },
        base: {
            evaluateEligibility: function(e) {
                try {
                    return null !== document.querySelector('.attn-oos')
                } catch (e) {
                    return !1
                }
            }
        }
    };
    var Rn = (e => (e.ActionButton = 'ActionButton', e.AgeGating = 'AgeGating', e.Background = 'Background', e.BubbleStyles = 'BubbleStyles', e.CheckoutProduct = 'CheckoutProduct', e.CloseIcon = 'CloseIcon', e.CompleteYourSignupSVG = 'CompleteYourSignupSVG', e.Countdown = 'Countdown', e.DismissButton = 'DismissButton', e.OptionalEmailButton = 'OptionalEmailButton', e.Image = 'Image', e.Input = 'Input', e.LegalText = 'LegalText', e.Logo = 'Logo', e.SuccessPhoneSVG = 'SuccessPhoneSVG', e.TextHeader = 'TextHeader', e.MobileExperience = 'MobileExperience', e.OfferWheel = 'OfferWheel', e.BubbleIcon = 'BubbleIcon', e.PrimaryCTA = 'PrimaryCTA', e.SMSPrefilledText = 'SMSPrefilledText', e.CustomCSS = 'CustomCSS', e.AttributeInputs = 'AttributeInputs', e.PageTimeout = 'PageTimeout', e.FeatureFlagCondition = 'FeatureFlagCondition', e.CustomAlreadySubscribedError = 'CustomAlreadySubscribedError', e.LandingPageURL = 'LandingPageURL', e.PageTimeoutRedirectButton = 'PageTimeoutRedirectButton', e.PreEngagementConsentButton = 'PreEngagementConsentButton', e.PreEngagementDenyButton = 'PreEngagementDenyButton', e.ProductHighlight = 'ProductHighlight', e.QrCodeSignup = 'QrCodeSignup', e))(Rn || {}),
        kn = (e => (e.INFO = 'INFO', e.WARNING = 'WARNING', e))(kn || {}),
        Dn = (e => (e.PLAIN = 'PLAIN', e.BLOCK = 'BLOCK', e.BOLD = 'BOLD', e))(Dn || {}),
        Bn = (e => (e.EST = 'America/New_York', e.CST = 'America/Chicago', e.MST = 'America/Denver', e.MST_AZ = 'America/Phoenix', e.PST = 'America/Los_Angeles', e.AKST = 'America/Anchorage', e.PRAST = 'America/Puerto_Rico', e.GMT = 'Europe/London', e.NST = 'America/St_Johns', e.AST = 'America/Halifax', e.AWT = 'Australia/Perth', e.ACWT = 'Australia/Eucla', e.ACT = 'Australia/Darwin', e.AETB = 'Australia/Brisbane', e.AET = 'Australia/Sydney', e.LHT = 'Australia/Lord_Howe', e.CEST = 'Europe/Paris', e.AZOST = 'Atlantic/Azores', e.ACT1 = 'America/Rio_Branco', e.AMT = 'America/Manaus', e.BRT = 'America/Sao_Paulo', e.FNT = 'America/Noronha', e.PT = 'America/Tijuana', e.MT = 'America/Hermosillo', e.CT = 'America/Mexico_City', e.ET = 'America/Cancun', e.NZDT = 'Pacific/Auckland', e))(Bn || {}),
        xn = (e => (e.enUS = 'en-US', e.enCA = 'en-CA', e.enGB = 'en-GB', e.enAU = 'en-AU', e.enNZ = 'en-NZ', e.enFR = 'en-FR', e.enBE = 'en-BE', e.enBR = 'en-BR', e.enCH = 'en-CH', e.enDE = 'en-DE', e.enDK = 'en-DK', e.enES = 'en-ES', e.enIT = 'en-IT', e.enMX = 'en-MX', e.enNL = 'en-NL', e.enNO = 'en-NO', e.enPL = 'en-PL', e.enPT = 'en-PT', e.enSE = 'en-SE', e.frFR = 'fr-FR', e.frBE = 'fr-BE', e.frCA = 'fr-CA', e.frCH = 'fr-CH', e.enIE = 'en-IE', e.itIT = 'it-IT', e.nlNL = 'nl-NL', e.ptPT = 'pt-PT', e.ptBR = 'pt-BR', e.esES = 'es-ES', e.esMX = 'es-MX', e.svSE = 'sv-SE', e.deDE = 'de-DE', e.nlBE = 'nl-BE', e.deCH = 'de-CH', e.plPL = 'pl-PL', e.noNO = 'no-NO', e.daDK = 'da-DK', e))(xn || {});

    function Mn(e) {
        if (null === e || !0 === e || !1 === e) return NaN;
        var t = Number(e);
        return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t)
    }

    function Un(e, t) {
        if (t.length < e) throw new TypeError(e + ' argument' + (e > 1 ? 's' : '') + ' required, but only ' + t.length + ' present')
    }

    function Fn(t) {
        Un(1, arguments);
        var n = Object.prototype.toString.call(t);
        return t instanceof Date || 'object' === e(t) && '[object Date]' === n ? new Date(t.getTime()) : 'number' == typeof t || '[object Number]' === n ? new Date(t) : new Date(NaN)
    }

    function Hn(t, n) {
        if (Un(2, arguments), !n || 'object' !== e(n)) return new Date(NaN);
        var r = n.years ? Mn(n.years) : 0,
            i = n.months ? Mn(n.months) : 0,
            a = n.weeks ? Mn(n.weeks) : 0,
            o = n.days ? Mn(n.days) : 0,
            c = n.hours ? Mn(n.hours) : 0,
            u = n.minutes ? Mn(n.minutes) : 0,
            s = n.seconds ? Mn(n.seconds) : 0,
            d = Fn(t),
            l = i || r ? function(e, t) {
                Un(2, arguments);
                var n = Fn(e),
                    r = Mn(t);
                if (isNaN(r)) return new Date(NaN);
                if (!r) return n;
                var i = n.getDate(),
                    a = new Date(n.getTime());
                return a.setMonth(n.getMonth() + r + 1, 0), i >= a.getDate() ? a : (n.setFullYear(a.getFullYear(), a.getMonth(), i), n)
            }(d, i + 12 * r) : d,
            f = o || a ? function(e, t) {
                Un(2, arguments);
                var n = Fn(e),
                    r = Mn(t);
                return isNaN(r) ? new Date(NaN) : r ? (n.setDate(n.getDate() + r), n) : n
            }(l, o + 7 * a) : l,
            v = 1e3 * (s + 60 * (u + 60 * c));
        return new Date(f.getTime() + v)
    }
    var Vn = (e => (e.SMS = 'sms', e.EMAIL = 'email', e.AGE_GATE = 'age_gate', e.METADATA_TEXT = 'metadata_text', e))(Vn || {}),
        jn = (e => (e.PARTIAL = 'partial', e.FULLSCREEN = 'fullscreen', e))(jn || {});
    xn.enGB, xn.enFR, xn.enBE, xn.enCH, xn.enDE, xn.enDK, xn.enES, xn.enIT, xn.enNL, xn.enNO, xn.enPL, xn.enPT, xn.enSE, xn.frFR, xn.frBE, xn.frCA, xn.frCH, xn.enIE, xn.itIT, xn.nlNL, xn.ptPT, xn.ptBR, xn.esES, xn.svSE, xn.deDE, xn.nlBE, xn.deCH, xn.plPL, xn.noNO, xn.daDK;
    const Gn = {
            backgroundColor: '#000000',
            fontColor: '#FFFFFF'
        },
        qn = {
            legal: '0.625rem'
        };
    var Yn = (e => (e.visitor = 'RELATIVE', e.global = 'ABSOLUTE', e))(Yn || {}),
        $n = (e => (e.DAYS = 'DAYS', e.HOURS = 'HOURS', e.MINUTES = 'MINUTES', e.SECONDS = 'SECONDS', e))($n || {});
    Bn.EST;
    var Wn = (e => (e.DESKTOP = 'DESKTOP', e.ON_SITE = 'ON_SITE', e.LANDING_PAGE = 'LANDING_PAGE', e.LEGAL = 'LEGAL', e.INTEGRATION = 'INTEGRATION', e.TEXT_TO_JOIN = 'TEXT_TO_JOIN', e.MANUAL_UPLOAD = 'MANUAL_UPLOAD', e))(Wn || {}),
        Kn = (e => (e.DYNAMIC = 'DYNAMIC', e.CONVERSATIONAL = 'CONVERSATIONAL', e.PRIVACY = 'PRIVACY', e.TERMS = 'TERMS', e.COUPON_DISPLAY_SCREEN = 'COUPON_DISPLAY_SCREEN', e.NO_SHOW = 'NO_SHOW', e.SHOPIFY_CHECKOUT = 'SHOPIFY_CHECKOUT', e.SHOPIFY_CHECKOUT_TRANSACTIONAL = 'SHOPIFY_CHECKOUT_TRANSACTIONAL', e.SHOPIFY_CHECKOUT_EMAIL = 'SHOPIFY_CHECKOUT_EMAIL', e.UNSUBSCRIBE = 'UNSUBSCRIBE', e.RECHARGE_CHECKOUT = 'RECHARGE_CHECKOUT', e.RECHARGE_CHECKOUT_TRANSACTIONAL = 'RECHARGE_CHECKOUT_TRANSACTIONAL', e.AFFILIATE_ENDPOINT = 'AFFILIATE_ENDPOINT', e.OFFER_DISPLAY = 'OFFER_DISPLAY', e.PREFERENCE_COLLECTION = 'PREFERENCE_COLLECTION', e.CODE = 'CODE', e.LANDING_PAGE = 'LANDING_PAGE', e.MOBILE_APP = 'MOBILE_APP', e.FULL_SCREEN = 'FULL_SCREEN', e.EMAIL_FULL_SCREEN = 'EMAIL_FULL_SCREEN', e.BUBBLE_FULL_SCREEN = 'BUBBLE_FULL_SCREEN', e.EMAIL_BUBBLE_FULL_SCREEN = 'EMAIL_BUBBLE_FULL_SCREEN', e.PARTIAL = 'PARTIAL', e.EMAIL_PARTIAL = 'EMAIL_PARTIAL', e.BUBBLE_PARTIAL = 'BUBBLE_PARTIAL', e.EMAIL_BUBBLE_PARTIAL = 'EMAIL_BUBBLE_PARTIAL', e.BUBBLE = 'BUBBLE', e.LIGHTBOX = 'LIGHTBOX', e.LIGHTBOX_BUBBLE = 'LIGHTBOX_BUBBLE', e.EMAIL_LIGHTBOX = 'EMAIL_LIGHTBOX', e.EMAIL_WIZARD = 'EMAIL_WIZARD', e.MANUAL_ENTRY = 'MANUAL_ENTRY', e.PRODUCT_DISPLAY = 'PRODUCT_DISPLAY', e))(Kn || {}),
        Jn = (e => (e.LEFT = 'left', e.CENTER = 'center', e.RIGHT = 'right', e.JUSTIFY = 'justify', e))(Jn || {});
    Dn.BLOCK, kn.WARNING;
    var Xn = (e => (e.OPEN = 'OPEN', e.IMPRESSION = 'IMPRESSION', e.LEAD = 'LEAD', e.EMAIL_LEAD = 'EMAIL_LEAD', e.CLOSE = 'CLOSE', e.EXPAND = 'EXPAND', e.SHRINK = 'SHRINK', e.DETECT_EXIT_INTENT = 'DETECT_EXIT_INTENT', e.SET_COOKIE = 'SET_COOKIE', e.RESIZE_FRAME = 'RESIZE_FRAME', e.CREATIVE_PAGE_VIEW = 'CREATIVE_PAGE_VIEW', e.ADD_TO_CART = 'ADD_TO_CART', e))(Xn || {}),
        zn = (e => (e.GOOGLE_ANALYTICS_4 = 'GOOGLE_ANALYTICS_4', e.GOOGLE_ANALYTICS = 'GOOGLE_ANALYTICS', e.FACEBOOK_PIXEL = 'FACEBOOK_PIXEL', e.NORTHBEAM_PIXEL = 'NORTHBEAM_PIXEL', e.DATALAYER_PUSH = 'DATALAYER_PUSH', e))(zn || {});
    zn.GOOGLE_ANALYTICS_4, zn.GOOGLE_ANALYTICS, zn.FACEBOOK_PIXEL, zn.NORTHBEAM_PIXEL, zn.DATALAYER_PUSH, zn.GOOGLE_ANALYTICS_4, zn.GOOGLE_ANALYTICS, zn.FACEBOOK_PIXEL, zn.NORTHBEAM_PIXEL, zn.DATALAYER_PUSH;
    const Zn = {
        [zn.GOOGLE_ANALYTICS_4]: {
            [Xn.IMPRESSION]: {
                name: 'impression',
                reportPageType: !1
            },
            [Xn.EMAIL_LEAD]: {
                name: 'submitEmail',
                reportEmail: !1,
                reportPageType: !1
            },
            [Xn.LEAD]: {
                name: 'submitSMS',
                reportPageType: !1
            },
            [Xn.CLOSE]: {
                name: 'close',
                reportPageType: !1
            },
            [Xn.EXPAND]: {
                name: 'expand',
                reportPageType: !1
            }
        },
        [zn.GOOGLE_ANALYTICS]: {
            [Xn.IMPRESSION]: {
                name: 'impression'
            },
            [Xn.EMAIL_LEAD]: {
                name: 'submitEmail',
                reportEmail: !1
            },
            [Xn.LEAD]: {
                name: 'submitSMS'
            },
            [Xn.CLOSE]: {
                name: 'close'
            },
            [Xn.EXPAND]: {
                name: 'expand'
            }
        },
        [zn.FACEBOOK_PIXEL]: {
            [Xn.IMPRESSION]: {
                name: 'ViewContent'
            },
            [Xn.EMAIL_LEAD]: {
                name: 'Contact',
                reportEmail: !1
            },
            [Xn.LEAD]: {
                name: 'Lead'
            },
            [Xn.CLOSE]: {
                name: 'Close'
            },
            [Xn.EXPAND]: {
                name: 'Expand'
            }
        },
        [zn.NORTHBEAM_PIXEL]: {
            [Xn.EMAIL_LEAD]: {
                name: 'submitEmail',
                reportEmail: !0
            },
            [Xn.LEAD]: {
                name: 'submitSMS',
                reportPhone: !0
            }
        },
        [zn.DATALAYER_PUSH]: {
            [Xn.IMPRESSION]: {
                name: 'impression'
            },
            [Xn.EMAIL_LEAD]: {
                name: 'submitEmail',
                reportEmail: !1
            },
            [Xn.LEAD]: {
                name: 'submitSMS'
            },
            [Xn.CLOSE]: {
                name: 'close'
            },
            [Xn.EXPAND]: {
                name: 'expand'
            }
        }
    };

    function Qn(e) {
        const t = {
            enabled: !1,
            id: '',
            reportCreative: !0,
            eventOptions: Zn[e]
        };
        if (e === zn.GOOGLE_ANALYTICS) t.eventCategory = 'Attentive';
        return t
    }
    for (const e in zn) Qn(e);

    function er(e, t, n = {}) {
        const {
            leading: r = !1,
            trailing: i = !0,
            maxWait: a
        } = n;
        let o, c, u, s = 0,
            d = 0;

        function l(t) {
            const n = c || [];
            return c = void 0, d = t, u = e(...n), u
        }

        function f(e) {
            const n = e - s;
            return 0 === s || n >= t || n < 0 || void 0 !== a && e - d >= a
        }

        function v() {
            const e = Date.now();
            if (f(e)) return p(e);
            o = setTimeout(v, function(e) {
                const n = e - d,
                    r = t - (e - s);
                return void 0 === a ? r : Math.min(r, a - n)
            }(e))
        }

        function p(e) {
            return o && clearTimeout(o), o = void 0, i && c ? l(e) : (c = void 0, u)
        }

        function m(...e) {
            const n = Date.now(),
                i = f(n);
            return c = e, s = n, i ? o ? (clearTimeout(o), o = setTimeout(v, t), l(s)) : (d = a = s, o = setTimeout(v, t), r ? l(a) : u) : (void 0 === o && (o = setTimeout(v, t)), u);
            var a
        }
        return m.cancel = function() {
            o && clearTimeout(o), s = 0, d = 0, c = void 0, o = void 0
        }, m.flush = function() {
            return o ? p(Date.now()) : u
        }, m
    }

    function tr(e, t, n) {
        if (e === t) return !0;
        if ((void 0 === e || void 0 === t || null === e || null === t) && (e || t)) return !1;
        const r = e ? .constructor.name,
            i = t ? .constructor.name;
        if (r !== i) return !1;
        if ('Array' === r) {
            if (e.length !== t.length) return !1;
            let n = !0;
            for (let r = 0; r < e.length; r++)
                if (!tr(e[r], t[r])) {
                    n = !1;
                    break
                }
            return n
        }
        if ('Object' === r) {
            let n = !0;
            const r = Object.keys(e),
                i = Object.keys(t);
            if (r.length !== i.length) return !1;
            for (let i = 0; i < r.length; i++)
                if (!tr(e[r[i]], t[r[i]])) {
                    n = !1;
                    break
                }
            return n
        }
        return e === t
    }
    var nr = (e => (e.BUBBLE = 'bubble', e.FIELD_CAPTURE = 'field_capture', e.SUCCESS = 'success', e.COUPON = 'coupon', e.EMAIL_GATE = 'email_gate', e.SPIN_TO_WIN = 'spin_to_win', e.OFFER_WHEEL = 'offer_wheel', e.EXISTING_SUBSCRIBER = 'existing_subscriber', e.LIVE_SMS = 'live_sms', e.PREVIEW_TOOLTIP = 'preview_tooltip', e.UNSUBSCRIBE = 'unsubscribe', e.PRE_ENGAGEMENT = 'pre_engagement', e.MYSTERY_OFFER = 'mystery_offer', e.EXISTING_SUBSCRIBER_EXPERIMENT = 'existing_subscriber_experiment', e.SCRATCH_OFF = 'scratch_off', e.PREFERENCE_COLLECTION = 'preference_collection', e))(nr || {});
    const rr = e => !!e && e.includes('TEXT');

    function ir(e) {
        return 'ct' in e && 'canvas' === e.ct
    }
    var ar = (e => (e.LEFT = 'left', e.RIGHT = 'right', e))(ar || {}),
        or = (e => (e.TOP = 'top', e.BOTTOM = 'bottom', e))(or || {});
    Rn.BubbleStyles;
    const cr = {
        color: Gn.fontColor,
        backgroundColor: Gn.backgroundColor,
        backgroundOpacity: '100%',
        transparentBackground: !1,
        size: qn.legal,
        font: 0,
        alignment: Jn.JUSTIFY
    };
    ((e, t) => {
        const n = [];
        if (void 0 === e.active || e.active) {
            const r = {
                v: 2,
                styles: {
                    color: e.textConfig ? .color,
                    backgroundColor: e.textConfig ? .backgroundColor,
                    backgroundOpacity: e.textConfig ? .backgroundOpacity,
                    transparentBackground: e.textConfig ? .transparentBackground,
                    fontSize: e.textConfig ? .size,
                    font: e.textConfig ? .font,
                    textAlign: e.textConfig ? .alignment ? ? Jn.JUSTIFY,
                    marginTop: e ? .marginTop,
                    marginBottom: e ? .marginBottom
                },
                content: {
                    customContent: e.content ? .customContent,
                    optionalLink: e.content ? .optionalLink
                },
                placement: Boolean(!e.displayBelowInputs) || t ? 'below-headers' : 'below-inputs'
            };
            e.checkbox ? .active && (r.checkbox = {
                border: e.checkbox ? .border,
                checkColor: e.checkbox ? .checkColor,
                icon: e.checkbox ? .icon,
                active: !0
            }), n.push(r)
        }
        if (e.content ? .additionalLegalText) {
            const t = {
                v: 2,
                styles: {
                    color: e.additionalLegalTextConfig ? .color || e.textConfig ? .color,
                    backgroundColor: e.additionalLegalTextConfig ? .backgroundColor || e.textConfig ? .backgroundColor,
                    backgroundOpacity: e.additionalLegalTextConfig ? .backgroundOpacity || e.textConfig ? .backgroundOpacity,
                    transparentBackground: e.additionalLegalTextConfig ? .transparentBackground ? ? e.textConfig ? .transparentBackground,
                    fontSize: e.additionalLegalTextConfig ? .size || e.textConfig ? .size,
                    font: e.additionalLegalTextConfig ? .font || e.textConfig ? .font,
                    textAlign: (e.additionalLegalTextConfig ? .alignment || e.textConfig ? .alignment) ? ? Jn.JUSTIFY
                },
                placement: 'below-buttons',
                content: {
                    customContent: e.content ? .additionalLegalText
                }
            };
            n.push(t)
        }
        return n
    })({
        textConfig: cr,
        content: {},
        additionalLegalTextConfig: cr
    }, !0)[0];
    nr.LIVE_SMS, Vn.SMS;
    const ur = e => e.subType === Kn.CONVERSATIONAL && (e.type === Wn.ON_SITE || e.type === Wn.DESKTOP),
        sr = ['immediately', 'delay', 'scroll', 'exitIntent', 'backInStock', 'pdpPrice', 'addToCart'],
        dr = ['overlay', 'support', 'embedded'];
    var lr = (e => (e.DATADOG_JAVASCRIPT_SAMPLING_RATE = 'DATADOG_JAVASCRIPT_SAMPLING_RATE', e.ENABLE_INVISIBLE_CAPTCHA = 'ENABLE_INVISIBLE_CAPTCHA', e.ENABLE_CREATIVE_SPECIFIC_ALREADY_SUB_MESSAGE = 'ENABLE_CREATIVE_SPECIFIC_ALREADY_SUB_MESSAGE', e.ENABLE_GROW_SINGLE_OPT_IN_FLOW = 'ENABLE_GROW_SINGLE_OPT_IN_FLOW', e.ENABLE_ANDROID_WEBVIEW_SUBMISSION = 'ENABLE_ANDROID_WEBVIEW_SUBMISSION', e.ENABLE_IMMEDIATE_BUBBLE_BEHAVIOR = 'ENABLE_IMMEDIATE_BUBBLE_BEHAVIOR', e))(lr || {}),
        fr = (e => (e.SOURCE = 'source', e.CAMPAIGN = 'campaign', e.CONTENT = 'content', e.MEDIUM = 'medium', e.TERM = 'term', e))(fr || {});
    const vr = '__attentive_email_creativeFilter';
    var pr = (e => (e.OVERLAY_DATA = 'OVERLAY_DATA', e.EXIT_INTENT = 'EXIT_INTENT', e))(pr || {});
    const mr = e => {
            const t = new Date;
            return t.setTime(t.getTime() + 1e3 * e), t
        },
        gr = () => mr(1800),
        yr = window;
    class _r {
        MAX_AGE;
        MAX_AGE_DAYS;
        userId;
        __attentive_domain;
        constructor() {
            const e = yr.__attentive_cfg && yr.__attentive_cfg.gdpr;
            this.MAX_AGE = e ? 33696e3 : 189216e4, this.MAX_AGE_DAYS = Math.round(this.MAX_AGE / 86400), this.userId = null, this.__attentive_domain = yr.__attentive_domain
        }
        getId() {
            return this.userId || this.setId(), this.userId
        }
        rotateId() {
            this.userId = null, P('__attentive_id'), P('__attentive_cco'), this.setId()
        }
        getCookie = e => document.cookie.replace(new RegExp(`(?:(?:^|.*;\\s*)${e}\\s*=\\s*([^;]*).*$)|^.*$`), '$1');
        createImg = e => {
            new Image(1, 1).src = `https://${this.__attentive_domain}${e}`
        };
        setId = () => {
            const e = '__attentive_cco',
                {
                    getQueryParam: t,
                    getCookie: n,
                    createImg: r
                } = this,
                i = n('__attentive_id'),
                a = n(e),
                o = t('attn-vid') || t('visitorId'),
                c = t('attn-sid') || t('subscriberId'),
                u = t('attn-eid') || t('externalId'),
                s = t('altid'),
                d = Boolean(i),
                l = this.userId;
            let f = !1;
            if (a) try {
                const e = new Date(Number(a) + 1e3 * this.MAX_AGE),
                    t = new Date;
                e.valueOf() - t.valueOf() < 2592e6 && (f = !0)
            } catch (e) {}
            d || null == o ? i && o ? (this.userId = i, o !== i && r(`/sv?qid=${o}&cid=${i}`)) : On && null !== localStorage.getItem('__attentive_id') ? (this.userId = localStorage.getItem('__attentive_id'), localStorage.removeItem('__attentive_id')) : this.userId = !i && !o || f ? Ln() : i : this.userId = o, c ? r(`/sv?sid=${c}&cid=${this.userId}`) : s ? r(u ? `/sv?altid=${s}&seid=${u}&cid=${this.userId}` : `/sv?altid=${s}&cid=${this.userId}`) : u ? r(`/sv?seid=${u}&cid=${this.userId}`) : i && f && r(`/sv?qid=${i}&cid=${this.userId}`), l !== this.userId && this.userId && N('__attentive_id', this.userId, {
                expires: this.MAX_AGE_DAYS
            }), a && !f || N(e, String(Date.now()), {
                expires: this.MAX_AGE_DAYS
            })
        };
        getQueryParam = e => {
            const {
                queryParams: t
            } = this;
            return t(yr.location.search, e) || t(yr.location.hash, e)
        };
        queryParams(e, t) {
            let n = null;
            return e.substring(1).split('&').forEach((e => {
                const r = e.split('=');
                r[0] === t && (n = r[1])
            })), n
        }
    }
    const hr = {
            klaviyo: () => window._learnq && window._learnq.isIdentified,
            bouncex: () => window.bouncex && window.bouncex.var
        },
        Er = {
            klaviyo: () => window._learnq && window._learnq.isIdentified && window._learnq.isIdentified instanceof Function && window._learnq.isIdentified(),
            bouncex: () => Boolean(window.bouncex && window.bouncex.vars) && window.bouncex.vars.email_submitted_attentive
        };

    function Cr(e) {
        for (const t in e) void 0 === e[t] && delete e[t];
        return e
    }
    const Ir = yr.__attentive_cfg && yr.__attentive_cfg.esms && yr.__attentive_cfg.esms in hr,
        wr = Ir && hr[yr.__attentive_cfg.esms],
        br = Ir && Er[yr.__attentive_cfg.esms],
        Ar = Ir && wr instanceof Function && br instanceof Function,
        Tr = async () => {
            if (Ar) {
                const e = async () => await new Promise((e => {
                    const t = setInterval((() => {
                        if (wr()) {
                            clearInterval(t);
                            const n = vr,
                                r = !!br();
                            N(n, JSON.stringify(r), {
                                expires: gr()
                            }), e()
                        }
                    }), 200);
                    setTimeout((() => {
                        clearInterval(t), e()
                    }), 3e3)
                }));
                await e()
            }
        },
        Sr = e => -1 !== document.cookie.indexOf(e),
        Or = e => {
            return (e => {
                if (!e) {
                    if (O('__attentive_iss')) return !0;
                    if (window.location.search.includes('externalId=')) return N('__attentive_iss', 'true', {
                        expires: gr()
                    }), !0
                }
                return !1
            })(e.ENABLE_SUBSCRIBER_CREATIVES) || !(!(n = e.REQUIRED_COOKIE) || n.every(Sr)) || (e => {
                if (e) {
                    const {
                        key: t,
                        value: n
                    } = e, r = O(t);
                    return void 0 !== n ? r === n : void 0 !== r
                }
                return !1
            })(e.DISALLOWED_COOKIES) || !!(t = e.DISALLOWED_PROPERTIES) && t() || !!e.SHOULD_BLOCK_PWA_DISPLAY_MODE && window.matchMedia('(display-mode: standalone)').matches || ((e, t) => {
                if (window.innerWidth >= 760 ? Boolean(e) : Boolean(t)) return 0 === document.cookie.replace(/(?:(?:^|.*;\s*)__attentive_id\s*=\s*([^;]*).*$)|^.*$/, '$1').length;
                return !1
            })(e.BOUNCE_X_DESKTOP_CUSTOMER, e.BOUNCE_X_CUSTOMER);
            var t, n
        },
        Lr = e => new Promise((t => setTimeout(t, e))),
        Nr = async e => {
            if (e) {
                const {
                    thirdPartyVariable: t,
                    timeout: n
                } = e, r = n || 1e3;
                await (async (e, t) => {
                    for (; !e();) await Lr(t)
                })(t, r)
            }
        };
    var Pr = (e => (e[e.SHOW = 0] = 'SHOW', e[e.DO_NOT_SHOW = 1] = 'DO_NOT_SHOW', e[e.HIDE_INITIAL = 2] = 'HIDE_INITIAL', e))(Pr || {});
    const Rr = (e, t, n) => !1 !== e && t !== nr.BUBBLE && n !== jn.PARTIAL,
        kr = 'aria-hidden',
        Dr = new Map;
    let Br = !1;

    function xr(e) {
        if ('attentive_overlay' === e.id) return !0;
        const t = e.tagName.toUpperCase();
        return 'META' === t || ('SCRIPT' === t || ('STYLE' === t || ('LINK' === t || ('INPUT' === t ? 'hidden' === e.type : 'NOSCRIPT' === t))))
    }

    function Mr() {
        for (const [e, t] of Array.from(Dr.entries())) xr(e) || t.processed || (t.processed = !0, e.setAttribute(kr, 'true'))
    }

    function Ur() {
        for (const [e, t] of Array.from(Dr.entries())) xr(e) || t.processed && (t.processed = !1, t.ariaHidden ? e.setAttribute(kr, t.ariaHidden) : e.removeAttribute(kr))
    }
    const Fr = () => {
        Br = !1, Ur()
    };
    const Hr = new MutationObserver((e => {
        for (const t of e)
            if ('attributes' === t.type) {
                const e = t.target;
                if ('true' === e.getAttribute(kr)) continue;
                Dr.delete(e)
            }
        const t = Array.from(document ? .body ? .children ? ? []);
        ! function(e) {
            for (const t of e) Dr.has(t) || Dr.set(t, {
                ariaHidden: t.getAttribute(kr),
                processed: !1
            });
            Br ? Mr() : Ur()
        }(t),
        function(e) {
            for (const t of e) Hr.observe(t, {
                attributeFilter: [kr]
            })
        }(t)
    }));
    try {
        document && Hr.observe(document.body, {
            childList: !0
        })
    } catch (e) {}
    const Vr = () => /Safari/.test(navigator.userAgent),
        jr = (e, t) => e.slice(0, t.length) === t,
        Gr = () => {
            const e = {};
            return document.cookie.split('; ').forEach((t => {
                if (jr(t, '__attentive')) {
                    const [n, ...r] = t.split('=');
                    e[n] = r.join('')
                }
            })), e
        },
        qr = (e, t) => {
            if (t.innerHeight >= t.documentHeight) return !0;
            const n = (e => Math.abs(e.top) / (e.documentHeight - e.innerHeight) * 100)(t),
                r = e.value;
            return r && n + 1 >= r
        },
        Yr = e => !!e ? .exitIntent ? .enabled,
        $r = (e, t, n) => {
            const r = (e => e.find((e => 'type' in e && e.type === nr.BUBBLE)))(e);
            if (void 0 === r) return !1;
            const i = t && parseInt(t),
                a = 'fields' in r ? r ? .fields : void 0,
                o = parseInt(a ? .showBubblePV || '');
            if (void 0 === a ? .showBubblePV || !i || !n) return !0;
            const c = i && n && Math.abs(i - parseInt(n)) + 1;
            return Boolean(c && c >= o)
        },
        Wr = e => {
            if (!e ? .length) return !1;
            const t = e && e.find((e => e.type === nr.BUBBLE)),
                n = t && t.fields;
            return !!(n && n.countdownSection && n.countdownSection.active)
        },
        Kr = (e, t) => {
            let n = new Date;
            switch (e) {
                case $n.DAYS:
                    n = Hn(n, {
                        days: Number(t)
                    });
                    break;
                case $n.HOURS:
                    n = Hn(n, {
                        hours: Number(t)
                    });
                    break;
                case $n.MINUTES:
                    n = Hn(n, {
                        minutes: Number(t)
                    });
                    break;
                case $n.SECONDS:
                    n = Hn(n, {
                        seconds: Number(t)
                    })
            }
            return n.toISOString()
        },
        Jr = e => {
            const t = '__attentive_timer';
            if (!O(t) && e ? .enabled && e ? .type === Yn.visitor && e ? .durationUnit && e ? .durationValue) {
                N(t, Kr(e.durationUnit, e.durationValue))
            }
        },
        Xr = () => /iPhone|iPad|iPod/.test(navigator.userAgent),
        zr = window.matchMedia('(max-width: 480px)'),
        Zr = /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i,
        Qr = /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i,
        ei = /android|ipad|playbook|silk/i,
        ti = {
            nokia: /nokia|lumia/
        },
        ni = {
            genericTab: /tablet/
        };
    const ri = window,
        ii = () => {
            const e = ri ? .attn_d0x0b_cfg;
            if (e) {
                const t = atob(e);
                return JSON.parse(t).bctu
            }
        },
        ai = (e = 'default') => {
            const t = {
                default: yr.__attentive_cfg && yr.__attentive_cfg.zi,
                disable: yr.__attentive_cfg && yr.__attentive_cfg.zd,
                enable: yr.__attentive_cfg && yr.__attentive_cfg.ze
            };
            return yr.__attentive_cfg && t[e]
        },
        oi = (e, t) => {
            const n = document.createElement('div');
            return n.style.position = 'fixed', n.style.left = '0', n.style.bottom = '0', n.style.width = '100vw', n.style.height = '0', n.style.setProperty('z-index', (e => {
                if (e && e.shouldApplyZIndex && e.zIndex) return String(e.zIndex);
                return ai('default') || '9223372036854775807'
            })(t.CONDITIONAL_Z_INDEX_MAP) || null), n.style.setProperty('color-scheme', 'none'), n.id = e, n
        },
        ci = e => {
            const t = e.getBoundingClientRect();
            return !!(e.offsetWidth || e.offsetHeight || t.width && t.height) && 'hidden' !== yr.getComputedStyle(e).visibility
        },
        ui = e => {
            const t = e || document.documentElement;
            return {
                top: t.scrollTop || document.body.scrollTop || window.pageYOffset,
                documentHeight: t.scrollHeight || document.body.scrollHeight,
                innerHeight: window.innerHeight
            }
        },
        si = '__attn_exit_intent_triggered',
        di = () => void 0 !== O(si),
        li = () => {
            const e = new Date(Date.now() + 36e5);
            N(si, 'true', {
                expires: e
            })
        },
        fi = (e, t) => {
            const n = r => {
                    r.clientY > 50 || (t(), e.removeEventListener('mousemove', n))
                },
                r = setTimeout((() => {
                    e.addEventListener('mousemove', n)
                }), 3e3);
            return () => {
                e.removeEventListener('mousemove', n), clearTimeout(r)
            }
        },
        vi = (e, t, n) => Math.abs(e) / (t - n) * 100,
        pi = (e, t, n) => {
            let r, i = 0;
            n && (r = e.querySelector(n) ? ? void 0);
            const a = er((() => {
                const {
                    top: n,
                    documentHeight: o,
                    innerHeight: c
                } = ui(r);
                vi(n, o, c) > 50 && (0 === n && (i = 0), n > i ? i = n : vi(n - i, o, c) > 3 && (t(), e.removeEventListener('touchmove', a)))
            }), o = 120, {
                leading: !0,
                trailing: !0,
                maxWait: o,
                ...c
            });
            var o, c;
            return e.addEventListener('touchmove', a), () => e.removeEventListener('touchmove', a)
        },
        mi = () => {
            const e = (() => {
                    const e = performance.getEntriesByType('resource').filter((e => 'script' === e.initiatorType && e.name.includes('dtag.js'))).sort(((e, t) => e.startTime - t.startTime));
                    if (e.length > 0) {
                        const t = e[0];
                        return {
                            start: t.fetchStart,
                            end: t.responseEnd
                        }
                    }
                })(),
                t = (() => {
                    const e = performance.getEntriesByType('mark');
                    return {
                        tagLoaded: e.find((e => e.name === w.TagCoreLoaded)),
                        tagCreativesLoaded: e.find((e => e.name === w.TagCreativesLoaded))
                    }
                })(),
                n = {
                    dtagStart: e ? .start,
                    dtagEnd: e ? .end,
                    tagLoaded: t.tagLoaded ? .startTime,
                    tagCreativesLoaded: t.tagCreativesLoaded ? .startTime
                };
            if (!(() => {
                    const e = yr.__attentive_cfg && yr.__attentive_cfg.lt && ('1' === yr.__attentive_cfg.lt || '2' === yr.__attentive_cfg.lt);
                    return Boolean(e || Ar)
                })()) {
                const e = performance.getEntriesByName(w.FetchCreativesStart, 'mark'),
                    t = performance.getEntriesByName(w.FetchCreativesEnd, 'mark');
                if (e.length > 1 || t.length > 1) return {};
                e.length > 0 && (n.fetchCreativesStart = e[0].startTime), t.length > 0 && (n.fetchCreativesEnd = t[0].startTime)
            }
            return n
        },
        gi = () => {
            const e = yr.__attentive_domain;
            if (On && e) {
                const t = yr.localStorage.getItem('attn_pdp');
                if (t) {
                    const n = JSON.parse(atob(t));
                    if (n[e]) return !0 === Array.isArray(n[e]) ? n[e] : [n[e]]
                }
            }
        },
        yi = function(e) {
            e.preventDefault(), e.stopPropagation()
        },
        {
            toggleScrollLock: _i,
            getCurrentValue: hi
        } = (() => {
            let e, t = !1;
            return {
                toggleScrollLock: n => {
                    if (t = n, n) {
                        if (!e) {
                            e = window.pageYOffset;
                            try {
                                const t = parseInt(getComputedStyle(document.body).height, 10) - (e + window.visualViewport.height);
                                t < 0 && window.scrollBy({
                                    top: t
                                })
                            } catch {}
                        }
                        document.body.style.overflow = 'hidden', document.body.style.position = 'absolute', document.body.style.top = -e + 'px', document.body.style.left = '0', document.body.style.right = '0', document.body.style.bottom = '0', document.body.style.height = 'unset', document.documentElement.style.overflow = 'hidden', document.documentElement.style.position = 'absolute', document.documentElement.style.top = '0', document.documentElement.style.left = '0', document.documentElement.style.right = '0', document.documentElement.style.bottom = '0'
                    } else document.body.style.removeProperty('overflow'), document.body.style.removeProperty('position'), document.body.style.removeProperty('top'), document.body.style.removeProperty('left'), document.body.style.removeProperty('right'), document.body.style.removeProperty('bottom'), document.body.style.removeProperty('height'), document.documentElement.style.removeProperty('overflow'), document.documentElement.style.removeProperty('position'), document.documentElement.style.removeProperty('top'), document.documentElement.style.removeProperty('left'), document.documentElement.style.removeProperty('right'), document.documentElement.style.removeProperty('bottom'), void 0 !== e && e >= 0 && (window.scrollTo({
                        top: e,
                        behavior: 'instant'
                    }), e = void 0)
                },
                getCurrentValue: () => t
            }
        })();

    function Ei(e, t) {
        e.ENABLE_SCROLLING_NO_STYLING || (e.ENABLE_SCROLLING_CUSTOM_STYLING_NO_SCROLL_LOCK ? e.ENABLE_SCROLLING_CUSTOM_STYLING_NO_SCROLL_LOCK() : hi() && (_i(!1), t.style.setProperty('z-index', ai('enable') || '9223372036854775807', 'important'), e.ENABLE_SCROLLING_CUSTOM_STYLING_WITH_SCROLL_LOCK && e.ENABLE_SCROLLING_CUSTOM_STYLING_WITH_SCROLL_LOCK())), document.body.removeEventListener('touchmove', yi)
    }
    const Ci = async (e, t) => {
        if (window.Shopify ? .routes ? .root) {
            const n = {
                items: [{
                    id: e,
                    quantity: t
                }]
            };
            try {
                if ((await fetch(`${window.Shopify?.routes?.root||'/'}cart/add.js`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(n)
                    })).ok) return 'success'
            } catch (e) {}
        }
    };

    function Ii(e, t, n) {
        const {
            action: r,
            thirdPartyAnalytics: i
        } = e, a = i && i[t];
        if (!a || !a.enabled) return;
        const o = a.eventOptions ? .[r],
            c = o ? .name || Zn[t] ? .[Xn[r]] ? .name;
        if (void 0 === c) return;
        const u = a.reportCreative && 'creativeId' in e ? e.creativeId : void 0,
            s = o && 'reportEmail' in o && o.reportEmail && 'email' in e ? e.email : void 0,
            d = 'email' in e ? e.email : void 0,
            l = 'phone' in e ? e.phone : void 0,
            f = 'closeType' in e ? e.closeType : void 0,
            v = o && 'reportPageType' in o && o.reportPageType,
            p = r === Xn.IMPRESSION && v && 'pageType' in e ? e.pageType : v && 'impressionPageType' in e ? e.impressionPageType : void 0;
        if (t === zn.GOOGLE_ANALYTICS_4) {
            const e = {
                source: 'Attentive',
                creative_id: u,
                creative_type: p,
                email: s
            };
            if (yr.gtag) {
                const t = n.GA4_CUSTOM_EVENT_FORMATTING;
                yr.gtag('event', c, Cr(t ? t(e) : e))
            } else yr.dataLayer && yr.dataLayer.push(Cr({ ...e,
                event: c
            }))
        }
        t === zn.FACEBOOK_PIXEL && yr.fbq && yr.fbq('track', c, Cr({
            creativeId: u,
            email: s,
            closeType: f
        })), t === zn.NORTHBEAM_PIXEL && yr.Northbeam && (r === Xn.EMAIL_LEAD && d ? yr.Northbeam.fireEmailCaptureEvent(d, 'Attentive') : r === Xn.LEAD && l && yr.Northbeam.fireCustomGoal(`phone_capture: ${l}`, {})), t === zn.DATALAYER_PUSH && (yr.dataLayer = yr.dataLayer || [], yr.dataLayer.push(Cr({
            event: c,
            source: 'Attentive',
            creative_id: u,
            creative_type: p,
            email: s
        })))
    }
    const wi = '__attentive_vf';

    function bi() {
        return O(wi)
    }
    const Ai = {
        marketing: {
            overlayElementID: 'attentive_overlay',
            creativeContainerID: 'attentive_creative',
            creativeContainerTitle: 'Sign Up via Text for Offers',
            useCustomEventHandling: !0
        },
        'live-sms': {
            overlayElementID: 'attentive_live_sms_overlay',
            creativeContainerID: 'attentive_live_sms_creative',
            creativeContainerTitle: 'Get real-time support via SMS',
            useCustomEventHandling: !1
        },
        backInStock: {
            overlayElementID: 'attentive_overlay',
            creativeContainerID: 'attentive_creative',
            creativeContainerTitle: 'Sign Up via Text for Offers',
            useCustomEventHandling: !0
        },
        topBar: {
            overlayElementID: 'attentive_top_bar_overlay',
            creativeContainerID: 'attentive_top_bar_creative',
            creativeContainerTitle: 'Sign Up via Text for Offers',
            useCustomEventHandling: !0
        },
        pdpPrice: {
            overlayElementID: 'attentive_pdp_price_overlay',
            creativeContainerID: 'attentive_pdp_price_creative',
            creativeContainerTitle: 'Sign Up via Text for Offers',
            useCustomEventHandling: !0
        }
    };
    class Ti {
        clientConfig;
        userId;
        lastElementInFocus = null;
        email = null;
        creativeContainer;
        overlayElement;
        loaded = !1;
        shouldResetIFrame;
        initialBottom = 0;
        requireRepaintOnOpen = !1;
        shouldDisableScroll = !1;
        attentiveConfig;#
        e;
        useCustomEventHandling = !1;
        windowEvent;
        onLoadFunction;
        constructor(e, t, n, r, i, a) {
            this.clientConfig = e, this.useCustomEventHandling = a, this.userId = t;
            const o = oi(n, e),
                c = ((e, t, n) => {
                    const r = document.createElement('iframe');
                    r.style.width = '100%', r.style.height = '0', r.style.position = 'absolute', r.style.bottom = '0', r.style.opacity = '0', r.style.transition = 'opacity 500ms', r.style.border = '0', r.style.overflow = 'hidden', r.style.visibility = 'hidden', r.allowTransparency = 'true', r.referrerPolicy = 'origin', r.id = e, r.allow = 'clipboard-write';
                    const i = n.IFRAME_CLASS;
                    i && i(r);
                    const a = yr ? .__attentive_cfg ? .iframeTitle;
                    return r.title = a || t, r
                })(r, i, e);
            var u;
            o.appendChild(c), this.creativeContainer = c, this.overlayElement = o, this.shouldResetIFrame = Xr() && Vr() && !!document.querySelector('meta[name=apple-itunes-app]'), this.shouldResetIFrame && (this.creativeContainer.style.transition = 'opacity 500ms, bottom 150ms ease-in-out', this.handleIFramePlacement()), this.show = this.show.bind(this), this.hide = this.hide.bind(this), this.orientationChangeHandler = this.orientationChangeHandler.bind(this), this.refocusEventListener = this.refocusEventListener.bind(this), this.windowEvent = (u = this.clientConfig ? .CUSTOM_WINDOW_EVENTS, u && document.querySelector(u) || yr)
        }
        creativeEventHandler = async e => {
            if (e.data && Object.prototype.hasOwnProperty.call(e.data, '__attentive')) {
                const t = e.data.__attentive;
                if (t.creativeId !== this.attentiveConfig ? .trackingParams ? .creativeId) return;
                const n = e.ports;
                ! function(e, t) {
                    const n = e.thirdPartyAnalytics;
                    for (const r in n) {
                        const i = n[r];
                        i ? .enabled && Ii(e, r, t)
                    }
                }(t, this.clientConfig);
                let r = !1;
                const i = this.attentiveConfig ? .trackingParams.creativeId,
                    a = this.attentiveConfig ? .trackingParams ? .countdownTimerFilter,
                    o = s(),
                    c = h();
                switch (t.action) {
                    case Xn.OPEN:
                        r = Rr(this.clientConfig.ada, t.pageType, t.layout), r && (Br = !0, Mr()), this.useCustomEventHandling && this.clientConfig.CUSTOM_OPEN_EVENTS && this.clientConfig.CUSTOM_OPEN_EVENTS(t), this.openCreative(t);
                        break;
                    case Xn.CLOSE:
                        this.creativeContainer.style.opacity = '0', r = Rr(this.clientConfig.ada), setTimeout((() => {
                            this.hide(i), this.resetFocusOnCreativeClose()
                        }), 500), r && Fr(), this.useCustomEventHandling && this.clientConfig.CUSTOM_CLOSE_EVENTS && this.clientConfig.CUSTOM_CLOSE_EVENTS(t), t.shouldSetViewFatigueCookie && (bi() || N(wi, 'true', {
                            expires: mr(86400)
                        }));
                        break;
                    case Xn.LEAD:
                        o && (o.setAttribute('data-signup-complete', 'true'), l(o)), c && (c.setAttribute('data-signup-complete', 'true'), I(c)), this.useCustomEventHandling && await (async (e, t) => {
                            e.CUSTOM_LEAD_EVENTS && await e.CUSTOM_LEAD_EVENTS(t)
                        })(this.clientConfig, t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.sdj && function({
                            phone: e,
                            creativeId: t
                        }) {
                            try {
                                window.sd && (window.sd.identify('', {
                                    phone_number: e
                                }), window.sd.track('registration', {
                                    phone_number: e,
                                    properties: {
                                        creativeId: t
                                    }
                                }))
                            } catch (e) {}
                        }(t), n ? .length && n[0] && n[0].postMessage('custom logic completed'), (({
                            phone: e
                        }) => {
                            ri ? .edgetag && ii() && e && ri.edgetag('user', 'phone', e)
                        })(t);
                        break;
                    case Xn.ADD_TO_CART:
                        n ? .length && n[0] && n[0].postMessage({
                            message: 'success' === await Ci(t.variantId, t.quantity) ? 'success' : 'failure',
                            variantId: t.variantId
                        });
                        break;
                    case Xn.IMPRESSION:
                        this.useCustomEventHandling && this.clientConfig.CUSTOM_IMPRESSION_EVENTS && this.clientConfig.CUSTOM_IMPRESSION_EVENTS(t), this.forwardEmail(t);
                        break;
                    case Xn.EMAIL_LEAD:
                        this.useCustomEventHandling && this.clientConfig.CUSTOM_EMAIL_LEAD_EVENTS && this.clientConfig.CUSTOM_EMAIL_LEAD_EVENTS(t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.klv && (({
                            email: e
                        }) => {
                            window._learnq && window._learnq.push(['identify', {
                                $email: e
                            }])
                        })(t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.wpm && function({
                            email: e
                        }) {
                            window.postMessage({
                                func: 'wrPush',
                                message: e
                            }, '*')
                        }(t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.ges && window.geq && window.geq.suppress(), yr.__attentive_cfg && '1' === yr.__attentive_cfg.oma && (({
                            email: e
                        }) => {
                            window.ometria && window.ometria.identify && window.ometria.identify(e)
                        })(t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.lcses && function({
                            email: e
                        }) {
                            try {
                                window.localStorage.setItem('_attn_', JSON.stringify({
                                    email: e
                                }))
                            } catch (e) {}
                        }(t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.sdes && function({
                            email: e,
                            creativeId: t
                        }) {
                            try {
                                window.sd && (window.sd.identify('', {
                                    email: e
                                }), window.sd.track('registration', {
                                    email: e,
                                    properties: {
                                        creativeId: t
                                    }
                                }))
                            } catch (e) {}
                        }(t), yr.__attentive_cfg && '1' === yr.__attentive_cfg.sthru && (({
                            email: e
                        }) => {
                            window.Sailthru && window.Sailthru.integration && e && window.Sailthru.integration('userSignUp', {
                                email: e,
                                source: 'Attentive'
                            })
                        })(t), (({
                            email: e
                        }) => {
                            ri ? .edgetag && ii() && e && ri.edgetag('user', 'email', e)
                        })(t);
                        break;
                    case Xn.EXPAND:
                        this.useCustomEventHandling && this.clientConfig.CUSTOM_EXPAND_EVENTS && this.clientConfig.CUSTOM_EXPAND_EVENTS(t), a && (Jr(a), this.sendMessageToCreative(pr.OVERLAY_DATA, {
                            overlayData: this.getOverlayData()
                        }));
                        break;
                    case Xn.SHRINK:
                        r = Rr(this.clientConfig.ada), r && Fr(), this.useCustomEventHandling && this.clientConfig.CUSTOM_SHRINK_EVENTS && this.clientConfig.CUSTOM_SHRINK_EVENTS(t);
                        break;
                    case Xn.DETECT_EXIT_INTENT:
                        Xr() && Vr() && (this.requireRepaintOnOpen = !0), this.detectExitIntent(t, a);
                        break;
                    case Xn.SET_COOKIE:
                        (({
                            cookieName: e,
                            cookieValue: t,
                            cookieAttributes: n = []
                        }) => {
                            const r = [`${jr(e,'__attentive')?'':'__attentive'}${e}=${t}`, 'path=/', ...n].join('; ');
                            document.cookie = r
                        })(t);
                        break;
                    case Xn.RESIZE_FRAME:
                        this.applyStylesToIFrame(t.style), this.resetIFrame(t.style ? .bottom ? ? '0');
                        break;
                    case Xn.CREATIVE_PAGE_VIEW:
                        this.useCustomEventHandling && this.clientConfig.CUSTOM_CREATIVE_PAGE_VIEW_EVENTS && this.clientConfig.CUSTOM_CREATIVE_PAGE_VIEW_EVENTS(t)
                }
            }
        };
        orientationChangeHandler(e) {
            e.matches || this.hide()
        }
        focus() {
            this.clientConfig.CUSTOM_SKIP_FOCUS || this.creativeContainer.focus()
        }
        refocusEventListener() {
            this.attentiveConfig ? .creativeConfig ? .type === Wn.DESKTOP && this.shouldDisableScroll && yr.setTimeout((() => {
                this.focus()
            }))
        }
        openCreative = e => {
            var t, n, r;
            this.clientConfig.CUSTOM_DISABLE_OPEN_CREATIVE && this.clientConfig.CUSTOM_DISABLE_OPEN_CREATIVE() || (!this.loaded && function() {
                const {
                    userAgent: e
                } = window.navigator, {
                    width: t
                } = window.screen, n = new RegExp(ti.nokia), r = new RegExp(ni.genericTab), i = new RegExp(Zr), a = new RegExp(Qr), o = new RegExp(ei);
                return !r.test(e) && !(!n.test(e) && (i.test(e) || a.test(e.substr(0, 4)) ? t > 480 : (o.test(e), 1)))
            }() && zr.addListener(this.orientationChangeHandler), this.shouldDisableScroll = e.pageType !== nr.BUBBLE && e.layout !== jn.PARTIAL, yr.removeEventListener('focus', this.refocusEventListener), yr.addEventListener('focus', this.refocusEventListener), this.applyStylesToIFrame(e.style), this.creativeContainer.style.opacity = '1', this.creativeContainer.style.visibility = 'visible', this.shouldDisableScroll ? (t = this.clientConfig, n = this.overlayElement, t.DISABLE_SCROLLING_NO_STYLING || (t.DISABLE_SCROLLING_CUSTOM_STYLING_NO_SCROLL_LOCK ? t.DISABLE_SCROLLING_CUSTOM_STYLING_NO_SCROLL_LOCK() : (_i(!0), n.style.setProperty('z-index', ai('disable') || '9223372036854775807', 'important'), t.DISABLE_SCROLLING_CUSTOM_STYLING_WITH_SCROLL_LOCK && t.DISABLE_SCROLLING_CUSTOM_STYLING_WITH_SCROLL_LOCK())), document.body.addEventListener('touchmove', yi)) : Ei(this.clientConfig, this.overlayElement), this.requireRepaintOnOpen && (r = this.overlayElement, setTimeout((() => {
                'fixed' === r.style.position && (r.style.position = 'relative', r.offsetHeight, r.style.position = 'fixed')
            }), 100)), this.resetIFrame(e.style ? .bottom ? ? '0'), e.pageType !== nr.BUBBLE && this.focus())
        };
        applyStylesToIFrame = e => {
            const t = this.clientConfig.IFRAME_CLASS;
            !t ? .(this.creativeContainer) && e && Object.assign(this.creativeContainer.style, e)
        };
        resetIFrame = e => {
            this.shouldResetIFrame && (this.initialBottom = parseInt(e, 10) || 0, yr.addEventListener('resize', this.handleIFramePlacement), this.windowEvent.addEventListener('scroll', this.handleIFramePlacement), this.handleIFramePlacement())
        };
        handleIFramePlacement = () => {
            yr.innerHeight < document.documentElement.clientHeight || (this.creativeContainer.style.bottom = `${this.initialBottom}`), this.postFrameHandler()
        };
        handleADACompliance = () => {
            this.clientConfig.ADA_COMPLIANT && (yr.addEventListener('keydown', (e => 27 === e.keyCode && this.hide()), !1), this.lastElementInFocus = document.activeElement)
        };
        resetFocusOnCreativeClose = () => {
            if (this.clientConfig.ADA_COMPLIANT)
                if (this.lastElementInFocus && 'body' !== this.lastElementInFocus.nodeName.toLowerCase() && ci(this.lastElementInFocus)) this.lastElementInFocus.focus();
                else if (this.clientConfig.ADA_REFOCUS_ELEMENT_SELECTOR) {
                const e = document.querySelector(this.clientConfig.ADA_REFOCUS_ELEMENT_SELECTOR);
                e ? e.focus() : document.body.focus()
            } else {
                const e = document.querySelectorAll('a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input[type="text"]:not([disabled]), input[type="radio"]:not([disabled]), input[type="checkbox"]:not([disabled]), select:not([disabled])');
                for (const t of e)
                    if (ci(t)) {
                        t.focus();
                        break
                    }
            }
        };
        postFrameHandler = er((() => {
            const e = Math.floor(this.creativeContainer.getBoundingClientRect().bottom) - yr.innerHeight;
            this.creativeContainer.clientHeight >= document.body.clientHeight ? this.creativeContainer.style.bottom = '0' : e > 0 && (this.creativeContainer.style.bottom = `${e+this.initialBottom}px`)
        }), 250);
        setEmail(e) {
            this.email = e
        }
        load(e) {
            yr.attnOverlayLoaded = !0;
            const t = this.clientConfig.TOP_BAR_CONTAINER_TARGET && this.clientConfig.TOP_BAR_CONTAINER_TARGET(e.attentiveConfig.trackingParams.creativeId),
                n = this.clientConfig.CONTAINER_TARGET_OVERLAY && this.clientConfig.CONTAINER_TARGET_OVERLAY(e.attentiveConfig.trackingParams.creativeId);
            t ? t.appendChild(this.creativeContainer) : n ? n.appendChild(this.overlayElement) : document ? .body ? .appendChild(this.overlayElement), this.loaded = !0
        }
        show(e) {
            this.handleADACompliance(), this.loaded || this.load(e), this.populateIframeContent(e), yr.addEventListener('resize', this.sendOverlayDataToCreative)
        }
        generateOnLoadFunction = e => () => {
            const {
                attentiveConfig: t
            } = e;
            this.#e = new MessageChannel, this.creativeContainer.contentWindow ? .postMessage('__attentiveInit', '*', [this.#e.port2]), this.sendAttentiveConfigToCreative(t)
        };
        populateIframeContent = async e => {
            const {
                creativeRendererIndexURL: t,
                attentiveConfig: n
            } = e;
            this.creativeContainer.src = t, this.iframeLoaded(), this.attentiveConfig = n, this.onLoadFunction && this.creativeContainer.removeEventListener('load', this.onLoadFunction), this.onLoadFunction = this.generateOnLoadFunction(e), this.creativeContainer.addEventListener('load', this.onLoadFunction, {
                once: !0
            })
        };
        getOverlayData = () => ({
            vendorIDs: rn([qt, Yt, $t, Wt, Kt]),
            clientWidth: document.documentElement.clientWidth,
            performanceMetrics: mi(),
            attentiveCookies: Gr(),
            productViewData: gi()
        });
        sendMessageToCreative = (e, t) => {
            this.creativeContainer && this.creativeContainer.contentWindow && this.creativeContainer.contentWindow.postMessage({
                __attentive: {
                    type: e,
                    data: t
                }
            }, '*')
        };
        sendOverlayDataToCreative = er((() => {
            this.sendMessageToCreative(pr.OVERLAY_DATA, {
                overlayData: this.getOverlayData()
            })
        }), 250);
        sendAttentiveConfigToCreative = e => {
            if (!this.#e) return;
            const t = {
                __attentiveConfig: { ...e,
                    overlayData: this.getOverlayData()
                }
            };
            this.#e.port1.postMessage(t)
        };
        sendTriggeredExitIntentToCreative = e => {
            di() || (e && (Jr(e), this.sendMessageToCreative(pr.OVERLAY_DATA, {
                overlayData: this.getOverlayData()
            })), li(), this.sendMessageToCreative(pr.EXIT_INTENT, {
                hasTriggeredExitIntent: !0
            }))
        };
        detectExitIntent = (e, t) => {
            const {
                creativeType: n,
                isBubbleCreative: r
            } = e;
            r && (di() || (n === Wn.DESKTOP ? fi(document, (() => this.sendTriggeredExitIntentToCreative(t))) : n === Wn.ON_SITE && pi(document, (() => this.sendTriggeredExitIntentToCreative(t)), this.clientConfig.CUSTOM_EXIT_INTENT_SCROLL_ELEMENT_SELECTOR || '')))
        };
        iframeLoaded() {
            (e => {
                if (e.ANNOUNCE_ADA_POPUP && -1 !== document.cookie.indexOf('attn_ada_test')) {
                    const e = document.querySelector('.attentiveButton');
                    e && e.click()
                }
            })(this.clientConfig), yr && yr.getComputedStyle && 'center' === yr.getComputedStyle(this.overlayElement).textAlign && (this.overlayElement.style.textAlign = 'left')
        }
        hide(e) {
            if (e && this.attentiveConfig ? .trackingParams.creativeId && e !== this.attentiveConfig ? .trackingParams.creativeId) return;
            const t = this.clientConfig.TOP_BAR_CONTAINER_TARGET && e && this.clientConfig.TOP_BAR_CONTAINER_TARGET(e);
            t ? t.removeChild(this.creativeContainer) : this.overlayElement.parentNode && this.overlayElement.parentNode.removeChild(this.overlayElement), this.creativeContainer.src = '', this.creativeContainer.style.visibility = 'hidden', this.clientConfig.ENABLE_SCROLL_BLACKLIST_SITE || Ei(this.clientConfig, this.overlayElement), zr.removeListener(this.orientationChangeHandler), yr.removeEventListener('resize', this.sendOverlayDataToCreative), yr.removeEventListener('focus', this.refocusEventListener), this.loaded = !1
        }
        forwardEmail(e) {
            this.email && (async e => {
                const {
                    domain: t = window.__attentive_domain,
                    creativeId: n,
                    email: r,
                    visitorId: i,
                    impressionPageType: a
                } = e, o = `https://${t}/track`, c = {};
                r && (c.email = r);
                const u = new URLSearchParams;
                u.append('s', '1'), u.append('a', 'CLICK'), u.append('id', i), a && u.append('pt', a), n && u.append('c', n);
                const s = O('_attn_bopd_');
                s && u.append('abs', s);
                const d = rn([qt, Yt, $t, Wt, Kt]);
                d && u.append('cui', JSON.stringify(d)), fetch(`${o}?${u}`, {
                    method: 'POST',
                    body: JSON.stringify(c)
                })
            })({
                email: this.email,
                creativeId: e.creativeId,
                visitorId: `${this.userId}`,
                impressionPageType: e.pageType
            })
        }
    }
    const Si = '__attn_atc_triggered',
        Oi = ({
            pageView: e,
            pageviewRuleLowerBound: t,
            bubbleMultiPage: n,
            bubbleCanvasPage: r
        }) => {
            const i = parseInt(e);
            let a = 0;
            if (n) {
                const e = n.fields;
                a = parseInt(e.showBubblePV || '')
            }
            r && (a = parseInt(r.showBubblePV || ''));
            const o = Math.abs(i - parseInt(t)) + 1;
            return 0 === a ? o > 1 : o >= a
        },
        Li = e => {
            const {
                firstPageDisplayed: t,
                pageview: n,
                pageviewRuleLowerBound: r
            } = e.trackingParams;
            let i = e.creativeConfig,
                a = !1;
            const o = e.deciders[lr.ENABLE_IMMEDIATE_BUBBLE_BEHAVIOR];
            if (e.trackingParams && o) {
                if (e.creativeConfig ? .subType === Kn.DYNAMIC)
                    if (ir(e.creativeConfig)) {
                        const i = Object.values(e.creativeConfig.pages).find((e => 'type' in e && e.type === nr.BUBBLE));
                        if (i)
                            if (t) {
                                !('BUBBLE' === t) && i.nextPage && (a = !0)
                            } else {
                                if (!!!bi() && n && r) {
                                    a = !Oi({
                                        pageView: n,
                                        pageviewRuleLowerBound: r,
                                        bubbleCanvasPage: i
                                    })
                                }
                            }
                    } else {
                        const i = e.creativeConfig.pages.find((e => e.type === nr.BUBBLE));
                        if (i)
                            if (t) {
                                'BUBBLE' === t || (a = !0)
                            } else {
                                if (!!!bi() && n && r) {
                                    a = !Oi({
                                        pageView: n,
                                        pageviewRuleLowerBound: r,
                                        bubbleMultiPage: i
                                    })
                                }
                            }
                    }
                return {
                    filteredCreativePagesConfig: e.creativeConfig,
                    skippedBubblePage: a
                }
            }
            if (e.creativeConfig ? .subType === Kn.DYNAMIC)
                if (ir(e.creativeConfig)) {
                    const o = Object.values(e.creativeConfig.pages).find((e => 'type' in e && e.type === nr.BUBBLE));
                    if (o)
                        if (t) {
                            if (!('BUBBLE' === t) && o.nextPage) {
                                const t = e.creativeConfig,
                                    n = o.id,
                                    r = o.nextPage;
                                delete t.pages[n], t.firstPageId = r, a = !0, i = t
                            }
                        } else {
                            if (!!!bi() && n && r) {
                                const {
                                    configWithSkippedBubblePage: t,
                                    hasSkippedBubblePage: c
                                } = (({
                                    pageView: e,
                                    pageviewRuleLowerBound: t,
                                    creativeConfig: n,
                                    bubblePage: r
                                }) => {
                                    const i = n,
                                        a = Oi({
                                            pageView: e,
                                            pageviewRuleLowerBound: t,
                                            bubbleCanvasPage: r
                                        });
                                    if (!a && r.nextPage) {
                                        const e = r.id,
                                            t = r.nextPage;
                                        delete i.pages[e], i.firstPageId = t
                                    }
                                    return {
                                        configWithSkippedBubblePage: i,
                                        hasSkippedBubblePage: !a
                                    }
                                })({
                                    pageView: n,
                                    pageviewRuleLowerBound: r,
                                    creativeConfig: e.creativeConfig,
                                    bubblePage: o
                                });
                                a = c, i = t
                            }
                        }
                } else {
                    const o = e.creativeConfig.pages.find((e => e.type === nr.BUBBLE));
                    if (o)
                        if (t) {
                            if (!('BUBBLE' === t)) {
                                const t = e.creativeConfig;
                                t.pages = t.pages.filter((e => e.type !== nr.BUBBLE)), a = !0, i = t
                            }
                        } else {
                            if (!!!bi() && n && r) {
                                const {
                                    configWithSkippedBubblePage: t,
                                    hasSkippedBubblePage: c
                                } = (({
                                    pageView: e,
                                    pageviewRuleLowerBound: t,
                                    creativeConfig: n,
                                    bubblePage: r
                                }) => {
                                    const i = n,
                                        a = Oi({
                                            pageView: e,
                                            pageviewRuleLowerBound: t,
                                            bubbleMultiPage: r
                                        });
                                    return a || (i.pages = i.pages.filter((e => e.type !== nr.BUBBLE))), {
                                        configWithSkippedBubblePage: i,
                                        hasSkippedBubblePage: !a
                                    }
                                })({
                                    pageView: n,
                                    pageviewRuleLowerBound: r,
                                    creativeConfig: e.creativeConfig,
                                    bubblePage: o
                                });
                                a = c, i = t
                            }
                        }
                }
            return {
                filteredCreativePagesConfig: i,
                skippedBubblePage: a
            }
        },
        Ni = (e, t, n, r) => {
            const {
                overlayElementID: i,
                creativeContainerID: a,
                creativeContainerTitle: o,
                useCustomEventHandling: c
            } = Ai[r];
            let s, v, p = -1,
                y = [];
            const h = new Ti(e, t.getId(), i, a, o, c),
                C = e => {
                    const t = parseInt(e.attentiveConfig.trackingParams.creativeId, 10);
                    n.registerCreativeMessageHandler(t, h.creativeEventHandler), h.show(e)
                },
                w = e => {
                    const t = parseInt(e.attentiveConfig.trackingParams.creativeId, 10);
                    n.registerCreativeMessageHandler(t, h.creativeEventHandler), h.load(e), p = t
                },
                b = e => {
                    const n = e.attentiveConfig.creativeConfig;
                    if ('customTrigger' in n && 'backInStock' === n.customTrigger ? .type) {
                        const r = document.getElementById('attn-waitlist-trigger');
                        if (r) {
                            const i = rr(e.attentiveConfig.trackingParams.subscriberChannels),
                                a = d(n.customTrigger, i);
                            a.onclick = async () => {
                                const n = r.getAttribute('data-product-id'),
                                    o = r.getAttribute('data-variant-id');
                                if (n && o) {
                                    const r = new URLSearchParams;
                                    r.append('c', e.attentiveConfig.trackingParams.creativeId), r.append('id', t.getId() ? ? ''), await fetch(`https://${yr.__attentive_domain}/user-input-collection?${r.toString()}`, {
                                            method: 'POST',
                                            body: JSON.stringify({
                                                waitlistEnrollment: {
                                                    productId: n,
                                                    variantId: o
                                                }
                                            })
                                        }),
                                        function({
                                            productId: e,
                                            variantId: t
                                        }) {
                                            const n = f();
                                            if (n && e && t) {
                                                const r = m({
                                                        productId: e,
                                                        variantId: t
                                                    }),
                                                    i = g();
                                                i.includes(r) || i.push(r), n.setAttribute(u, i.join(','))
                                            }
                                        }({
                                            productId: n,
                                            variantId: o
                                        });
                                    const c = 'true' === a.getAttribute('data-signup-complete');
                                    i || c ? l(a) : (w(e), C(e))
                                }
                            }, r.appendChild(a)
                        }
                    }
                },
                A = (t, r = {}) => {
                    const i = (a = t, JSON.parse(JSON.stringify(a)));
                    var a;
                    const {
                        email: o,
                        hideInitialView: c,
                        skipLoadingRestrictions: u,
                        previouslyLoaded: d,
                        trigger: l = 'immediately',
                        initiator: f
                    } = r, m = parseInt(i.attentiveConfig.trackingParams.creativeId, 10);
                    (() => {
                        const e = h.attentiveConfig ? .trackingParams ? .creativeId;
                        e && n.unregisterCreativeMessageHandler(parseInt(e, 10))
                    })();
                    const {
                        attentiveConfig: g
                    } = i, {
                        filteredCreativePagesConfig: A,
                        skippedBubblePage: T
                    } = Li(g);
                    if (g.creativeConfig = A, g.creativeParams.skippedBubblePage = T, g.creativeParams.displayTrigger = l, g.creativeParams.initiator = f, g.creativeParams.adblockerStatus = O('_attn_bopd_'), void 0 !== o && h.setEmail(o), u) return d ? void C(i) : (w(i), void(p === m && C(i)));
                    const S = async () => {
                            const t = await (async e => (await Promise.all([Tr(), Nr(e.SHOULD_DELAY_OVERLAY_THIRDPARTY)]), yr.__attentive_cfg && '1' === yr.__attentive_cfg.lt ? 1 : yr.__attentive_cfg && '2' === yr.__attentive_cfg.lt ? yr.attnOverlayHidden ? 1 : 2 : Or(e) ? 1 : 0))(e);
                            t !== Pr.DO_NOT_SHOW && (w(i), p !== m || c || C(i))
                        },
                        L = () => {
                            const t = i.attentiveConfig.displayRules,
                                n = {
                                    immediately: () => {
                                        S()
                                    },
                                    delay: () => {
                                        const e = (e => {
                                                if (e ? .delay ? .enabled && Number(e.delay.value)) return e ? .delay
                                            })(t),
                                            n = setTimeout(S, 1e3 * (e ? .value ? ? 0));
                                        y.push((() => clearTimeout(n)))
                                    },
                                    scroll: () => {
                                        const n = (e => {
                                            if (e ? .scroll ? .enabled && Number(e.scroll.value) > -1) return e ? .scroll
                                        })(t);
                                        if (Number(n ? .value) > -1) {
                                            const t = () => {
                                                const r = e ? .CUSTOM_WINDOW_EVENTS && document.querySelector(e.CUSTOM_WINDOW_EVENTS) || void 0,
                                                    i = ui(r);
                                                (0 === n ? .value || n && i && qr(n, i)) && (S(), yr.removeEventListener('scroll', t))
                                            };
                                            yr.addEventListener('scroll', t), t(), y.push((() => yr.removeEventListener('scroll', t)))
                                        }
                                    },
                                    exitIntent: () => {
                                        const n = Yr(t),
                                            r = i.attentiveConfig.trackingParams.countdownTimerFilter;
                                        if (n) {
                                            const t = i.attentiveConfig.creativeConfig,
                                                {
                                                    pageview: n,
                                                    pageviewRuleLowerBound: a
                                                } = i.attentiveConfig.trackingParams,
                                                {
                                                    type: o
                                                } = t;
                                            let c = !1,
                                                u = !1;
                                            if (ir(t)) {
                                                const e = Object.values(t.pages).find((e => 'type' in e && e.type === nr.BUBBLE));
                                                e && (c = ((e, t, n) => {
                                                    const r = t && parseInt(t),
                                                        i = parseInt(e.showBubblePV);
                                                    if (!r || !n) return !0;
                                                    const a = r && n && Math.abs(r - parseInt(n)) + 1;
                                                    return Boolean(a && a >= i)
                                                })(e, n, a))
                                            } else c = $r(t.pages, n, a), u = Wr(t.pages);
                                            const s = () => {
                                                if (li(), r ? .enabled && r.type === Yn.visitor) return Jr(r), void S();
                                                S()
                                            };
                                            if (c) u && r && r ? .enabled && r ? .type === Yn.visitor && Jr(r), S();
                                            else {
                                                if (di()) return;
                                                if (o === Wn.DESKTOP) {
                                                    const e = fi(document, s);
                                                    y.push(e)
                                                }
                                                if (o === Wn.ON_SITE) {
                                                    const t = pi(document, s, e.CUSTOM_EXIT_INTENT_SCROLL_ELEMENT_SELECTOR || '');
                                                    y.push(t)
                                                }
                                            }
                                        }
                                    },
                                    backInStock: () => {
                                        v = i, b(i)
                                    },
                                    pdpPrice: () => {
                                        const e = i.attentiveConfig.creativeConfig;
                                        if ('customTrigger' in e && 'pdpPrice' === e.customTrigger ? .type) {
                                            const t = document.getElementById(_);
                                            if (t) {
                                                const n = E(e.customTrigger);
                                                n.onclick = async () => {
                                                    rr(i.attentiveConfig.trackingParams.subscriberChannels) || 'true' === n.getAttribute('data-signup-complete') ? I(n) : (w(i), C(i))
                                                }, t.appendChild(n)
                                            }
                                        }
                                    },
                                    addToCart: () => {
                                        s = i
                                    }
                                };
                            i.attentiveConfig.creativeConfig && !ir(i.attentiveConfig.creativeConfig) && ((e, t, n) => {
                                const r = Yr(t),
                                    i = e.attentiveConfig.trackingParams.countdownTimerFilter,
                                    a = Wr(n);
                                if (!r && i ? .enabled && i ? .type === Yn.visitor) {
                                    const {
                                        pageview: t,
                                        pageviewRuleLowerBound: r
                                    } = e.attentiveConfig.trackingParams;
                                    n && t && r && $r(n, t, r) ? a && Jr(i) : Jr(i)
                                }
                            })(i, t, i.attentiveConfig.creativeConfig.pages);
                            return n[l](), {
                                triggerAddToCartCreative: n.addToCart
                            }
                        },
                        N = e.SHOULD_DELAY_OVERLAY_CUSTOM;
                    if (N) return void N(L);
                    const {
                        triggerAddToCartCreative: P
                    } = L();
                    return {
                        triggerAddToCartCreative: P
                    }
                };
            return {
                showCreative: A,
                showCreatives: (e, t) => {
                    sr.forEach((n => {
                        const r = e[n];
                        r && A(r, { ...t,
                            trigger: n
                        })
                    }))
                },
                hideCreatives: () => {
                    h.hide(), y.forEach((e => e())), y = []
                },
                triggerAddToCartCreative: () => {
                    const e = s;
                    if (!e) return;
                    let t = 'page',
                        n = 0;
                    const r = e.attentiveConfig.displayRules ? .addToCart,
                        {
                            trackingParams: i
                        } = e.attentiveConfig;
                    if (r ? .enabled && r.config && r.config.firstPage && r.config.frequency ? (t = r.config.frequency, n = parseInt(r.config.firstPage, 10)) : i.aiCreativeRules && (t = 'session', n = 8), 'session' === t && void 0 !== O(Si)) return;
                    if (i.pageview && parseInt(i.pageview, 10) < n) return;
                    e.attentiveConfig.trackingParams.firstPageDisplayed = 'FIELD_CAPTURE';
                    const {
                        attentiveConfig: a
                    } = e, {
                        filteredCreativePagesConfig: o,
                        skippedBubblePage: c
                    } = Li(a);
                    a.creativeConfig = o, a.creativeParams.skippedBubblePage = c, w(e), C(e), s = void 0, (() => {
                        const e = new Date(Date.now() + 18e5);
                        N(Si, 'true', {
                            expires: e
                        })
                    })()
                },
                reattachWaitlistButton: () => {
                    v && b(v)
                }
            }
        },
        Pi = () => {
            const e = new Map,
                t = t => {
                    if (!(n = t).data || !Object.prototype.hasOwnProperty.call(n.data, '__attentive')) return;
                    var n;
                    const {
                        data: {
                            __attentive: {
                                creativeId: r
                            }
                        }
                    } = t, i = e.get(parseInt(r, 10));
                    i && i(t)
                };
            window.removeEventListener('message', t), window.addEventListener('message', t);
            return {
                registerCreativeMessageHandler: (t, n) => {
                    e.set(t, n)
                },
                unregisterCreativeMessageHandler: t => {
                    e.delete(t)
                },
                removeEventListener: () => {
                    window.removeEventListener('message', t)
                }
            }
        },
        Ri = async e => {
            if (e) {
                const {
                    interval: t,
                    conditionCheck: n,
                    maxTime: r
                } = e;
                await (async (e, t, n) => {
                    const r = n ? Kr($n.SECONDS, n) : null;
                    for (;
                        (!r || (new Date).toISOString() <= r) && !e();) await Lr(t)
                })(n, t, r)
            }
        };
    const ki = async e => {
            const t = await (n = e, new Promise((e => {
                setTimeout((() => {
                    const t = document.createElement('script');
                    t.type = 'text/javascript', t.src = `/cdn.attn.tv/growth-tag-assets/client-configs/${n}.js`, t.setAttribute('async', 'true'), t.onload = () => {
                        const t = yr.__attentive_client_cfg;
                        return e(t || null)
                    }, t.onerror = () => e(null), ((document.getElementsByTagName('head') || [null])[0] || document.getElementsByTagName('script')[0].parentNode).appendChild(t)
                }))
            })));
            var n;
            return t || {}
        },
        Di = async () => {
            const e = (() => {
                const e = {},
                    t = yr ? .attn_d0x0b_cfg;
                if (t) {
                    const n = atob(t),
                        r = JSON.parse(n);
                    e.creativesConfig = r.cc, e.externalCompanyId = r.ceid
                }
                return e
            })();
            return { ...e.externalCompanyId ? await ki(e.externalCompanyId) : {},
                ...e.creativesConfig
            }
        },
        Bi = '__attentive_ss_referrer',
        xi = 'ORGANIC',
        Mi = () => {
            const e = O(Bi) ? ? null;
            if (e) return e;
            const t = document.referrer || xi;
            return N(Bi, t, {
                expires: gr()
            }), t
        };

    function Ui(e) {
        if (!e.includes('?')) return {};
        return e.slice(e.indexOf('?') + 1).split('&').reduce(((e, t) => {
            const [n, r] = t.split('=');
            return e[n] = r, e
        }), {})
    }

    function Fi(e) {
        const t = Ui(location.search);
        return t[e] ? t[e] : null
    }
    const Hi = 'utm_',
        Vi = '__attentive_utm_param_',
        ji = () => {
            const e = {};
            for (const t of Object.values(fr)) {
                const n = O(`${Vi}${t}`);
                n && (e[t] = n)
            }
            return e
        },
        Gi = (e, t) => {
            const n = {};
            Array.isArray(e.cook) && e.cook.forEach((e => {
                const t = O(e);
                void 0 !== t && (n[e] = t)
            }));
            return {
                cookies: n,
                utmParams: ji(),
                productIds: (() => {
                    const e = localStorage.getItem('attn_pdp');
                    if (e) try {
                        const t = JSON.parse(atob(e)),
                            n = Object.values(t)[0];
                        return n.map((e => parseInt(e.sku))).filter((e => !isNaN(e)))
                    } catch (e) {}
                })(),
                pd: (() => {
                    const e = {
                        adblocked: 1,
                        browser: 2,
                        unknown: 3
                    }[O('_attn_bopd_')];
                    if (e) return e
                })(),
                ...t !== xi && {
                    referrer: t
                }
            }
        },
        qi = '__attentive_pv';

    function Yi() {
        const e = parseInt(O(qi) ? ? '', 10);
        return e || 0
    }
    const $i = e => {
            let t;
            e && (t = e());
            const n = (() => {
                if (Ir) {
                    const e = O(vr);
                    return !!e && 'false' !== e
                }
            })();
            return n && (t = n), Boolean(t)
        },
        Wi = e => {
            try {
                if (e) return e()
            } catch {
                return
            }
        },
        Ki = e => {
            let t;
            if (e.app) t = (() => {
                try {
                    return new URLSearchParams(window.location.search).get('debug')
                } catch (e) {
                    return null
                }
            })();
            else if (e.DEBUG_PASSWORD) return t
        },
        Ji = e => {
            const {
                customFilterParam: t,
                anonymousId: n,
                creativeID: r,
                clientConfig: i,
                userId: a,
                targets: o,
                triggers: c
            } = e, u = new URLSearchParams;
            u.append('v', '2026.07.2'), u.append('r', window.top.document.referrer), u.append('id', `${a}`), u.append('pv', `${Yi()}`), u.append('l', window.top.document.location.href);
            const {
                deviceWidth: s,
                deviceHeight: d
            } = (e => {
                let t = window.innerWidth,
                    n = window.innerHeight;
                if (e) {
                    const {
                        width: r,
                        height: i
                    } = e();
                    t = r, n = i
                }
                return {
                    deviceWidth: t,
                    deviceHeight: n
                }
            })(i.CUSTOM_DEVICE_SIZE);
            u.append('w', `${s}`), u.append('h', `${d}`);
            const l = Mi();
            l && u.append('ss_ref', `${l}`);
            const f = ((e, t) => {
                let n;
                return t && (n = t()), n = e || n, n
            })(n, i.ANON_ID_PARAMS);
            f && u.append('a', f);
            const v = ((e, t) => {
                let n;
                return t && (n = t()), n = e || n, n && 'string' == typeof n && (n = n.replace(/"/g, '')), n
            })(t, i.GET_CREATIVE_FILTER_PARAM);
            v && u.append('s', `${v}`);
            const p = $i(i.GET_EMAIL_CREATIVE_FILTER_PARAM);
            p && u.append('hasEmail', `${p}`), r && u.append('force_show_creative', `${r}`);
            const m = Fi('ignore_filters');
            m && u.append('ignore_filters', m);
            const g = (() => {
                const e = O('__attentive_timer');
                if (e && new Date > new Date(e)) return !0;
                return !1
            })();
            g && u.append('rct_exp', `${g}`), o && o.forEach((e => {
                u.append('ta', e)
            })), c && c.forEach((e => {
                u.append('tr', e)
            }));
            const y = Fi('attn-eid') || Fi('externalId');
            y && u.append('seid', y);
            const _ = Fi('altid');
            _ && u.append('altid', _);
            const h = Ki(i);
            return h && u.append('debug', h), u.append('f', '3'), u
        },
        Xi = e => decodeURIComponent((e || '').replace(/\+/g, ' ')),
        zi = e => {
            switch (e.triggerType) {
                case 'immediately':
                    return {
                        immediately: {
                            enabled: !0
                        }
                    };
                case 'delay':
                    return {
                        delay: {
                            enabled: !0,
                            value: e.seconds
                        }
                    };
                case 'scroll':
                    return {
                        scroll: {
                            enabled: !0,
                            value: e.depth
                        }
                    };
                case 'exitIntent':
                    return {
                        exitIntent: {
                            enabled: !0
                        }
                    };
                case 'backInStock':
                    return {
                        backInStock: {
                            enabled: !0
                        }
                    };
                case 'pdpPrice':
                    return {
                        pdpPrice: {
                            enabled: !0
                        }
                    };
                case 'addToCart':
                    return {
                        addToCart: {
                            enabled: !0,
                            config: {
                                frequency: 'page-view' === e.frequency ? 'page' : 'session',
                                firstPage: '0'
                            }
                        }
                    };
                default:
                    return (e => {
                        throw new Error('Not all trigger types are handled')
                    })()
            }
        },
        Zi = (e, t) => {
            const n = {},
                r = yr.__attentive_domain || '',
                i = e => {
                    const i = zi(e.renderingFields.displayTrigger),
                        a = ((e, t, n, r) => ({
                            creativeConfig: e.creativeConfig && JSON.parse(e.creativeConfig),
                            companyMetadata: {
                                companyName: Xi(e.companyName),
                                displayName: Xi(e.displayName),
                                companyUrl: e.companyUrl,
                                customerPrivacyLink: e.privacyLink,
                                customerTermsLink: e.customerTermsLink,
                                attentivePrivacyLink: e.attentivePrivacyLink,
                                attentiveTermsLink: e.termsLink,
                                allAttentiveTermsLinks: e.allAttentiveTermsLinks || {},
                                emailAddress: e.emailAddress,
                                companyAddress: e.companyAddress,
                                country: e.country,
                                language: e.language,
                                companyPhone: e.companyPhone
                            },
                            displayRules: r,
                            creativeParams: {
                                showEmail: e.showEmail ? 'true' : 'false'
                            },
                            prefill: e.prefillEmail ? {
                                email: e.prefillEmail
                            } : void 0,
                            trackingParams: {
                                attnDomain: t,
                                attentiveAPI: e.attentiveAPI,
                                impressionId: e.impressionId,
                                creativeId: e.creativeId,
                                creativeName: e.creativeConfig && JSON.parse(e.creativeConfig) ? .base ? .fields ? .creativeName,
                                userId: e.userId,
                                isSubscriber: e.isSubscriber,
                                hasEmail: $i(n.GET_EMAIL_CREATIVE_FILTER_PARAM),
                                userEmail: Wi(n.GET_EMAIL_CREATIVE_PARAM),
                                subscriberChannels: e.subscriberChannels,
                                companyExternalId: e.encodedCompanyExternalId,
                                sourceUrl: e.sourceUrl,
                                environment: e.environment,
                                anonymousId: e.anonymousId,
                                encodedSubscriberExternalId: e.encodedSubscriberExternalId,
                                templateId: 'string' == typeof e.templateId ? parseInt(e.templateId, 10) : void 0,
                                pageview: 'null' === e.pageview ? void 0 : e.pageview,
                                pageviewRuleLowerBound: 'null' === e.pageviewRuleLowerBound ? void 0 : e.pageviewRuleLowerBound,
                                countdownTimerFilter: e.countdownTimerFilter,
                                productVariants: e.productVariants,
                                firstPageDisplayed: e.firstPageDisplayed,
                                aiCreativeRules: e.aiCreativeRules
                            },
                            deciders: e.deciders || {},
                            overrides: {}
                        }))(e.renderingFields, r, t, i),
                        o = sr.filter((e => a.displayRules && a.displayRules[e] ? .enabled));
                    o.length || o.push('immediately');
                    const c = (e => ur(e.creativeConfig) ? 'support' : ['63206', '441976'].includes(e.trackingParams.creativeId) ? 'embedded' : 'overlay')(a),
                        u = n[c] ? ? {};
                    o.forEach((t => {
                        u[t] = {
                            attentiveConfig: a,
                            creativeRendererIndexURL: e.contentUrl
                        }
                    })), n[c] = u
                };
            if ((e => 'renderingFields' in e)(e)) i(e);
            else if ((e => 'creatives' in e)(e)) {
                const {
                    creatives: {
                        marketing: t,
                        'live-sms': n,
                        topBar: r
                    }
                } = e;
                t && t.length > 0 && i(t[0]), n && n.length > 0 && i(n[0]), r && r.length > 0 && i(r[0])
            } else dr.forEach((t => {
                const n = e.targets[t];
                n && sr.forEach((e => {
                    const t = n[e];
                    t && i(t)
                }))
            }));
            return n
        },
        Qi = (e, t) => {
            const n = JSON.parse(JSON.stringify(e)),
                r = Object.values(n.pages).find((e => 'type' in e && e.type === nr.BUBBLE));
            if (r) {
                const e = r.styles;
                void 0 === e.bottom && void 0 !== e.top || ((e, t) => {
                    switch (t) {
                        case ar.LEFT:
                            e.left && (e.right = '5px', e.left = void 0);
                            break;
                        case ar.RIGHT:
                            e.right && (e.left = '5px', e.right = void 0)
                    }
                })(e, t)
            }
            return n
        },
        ea = (e, t) => {
            const n = JSON.parse(JSON.stringify(e)),
                r = n.pages.find((e => 'type' in e && e.type === nr.BUBBLE));
            if (r) {
                const e = r.fields.position,
                    n = r.fields.verticalPosition;
                void 0 !== n && n !== or.BOTTOM || e !== t || (r.fields.position = e === ar.LEFT ? ar.RIGHT : ar.LEFT)
            }
            return n
        },
        ta = e => {
            const t = e.support,
                n = e.overlay,
                r = e.embedded;
            if (!t || !n) return e;
            const i = (e => sr.map((t => {
                const n = e[t] ? .attentiveConfig ? .creativeConfig;
                return n && ur(n) ? n.base.fields.position : null
            })).find((e => null !== e)))(t);
            return i ? (sr.forEach((e => {
                const t = n[e];
                if (!t) return;
                const {
                    creativeConfig: r
                } = t.attentiveConfig;
                r && !ur(r) && (ir(r) ? t.attentiveConfig.creativeConfig = Qi(r, i) : t.attentiveConfig.creativeConfig = ea(r, i), n[e] = t)
            })), {
                support: t,
                overlay: n,
                embedded: r
            }) : e
        },
        na = async (e, t) => {
            try {
                const n = Mi(),
                    r = await fetch(e, {
                        method: 'POST',
                        body: JSON.stringify({ ...Gi(t, n)
                        })
                    });
                if ('https://creatives.attn.tv' === window.location.origin && (t.app ? await (async e => {
                        try {
                            const t = await e.json(),
                                n = {
                                    status: e.status,
                                    body: t
                                };
                            window.postMessage(n, 'https://creatives.attn.tv')
                        } catch (e) {}
                    })(r.clone()) : t.ON_FETCH_CREATIVES && await t.ON_FETCH_CREATIVES(r.clone())), 200 !== r.status) return {};
                return ((e, t) => {
                    const n = Zi(e, t);
                    return ta(n)
                })(await r.json(), t)
            } catch {
                return {}
            }
        },
        ra = async (e, t = {}) => {
            const n = (r = {
                clientConfig: e,
                creativeID: t.creativeID ? ? null,
                customFilterParam: t.customFilterParam ? ? null,
                userId: t.userID ? ? null,
                anonymousId: t.anonymousID ? ? null,
                triggers: t.triggers,
                targets: t.targets
            }, `https://${yr.__attentive_domain}/unrenderedCreative?${Ji(r).toString()}`);
            var r;
            return na(n, e)
        },
        ia = '__attentive_dv';

    function aa(e) {
        const t = new Date;
        t.setTime(t.getTime() + 60 * e * 60 * 1e3), N(ia, '1', {
            expires: t
        })
    }

    function oa(e) {
        try {
            void 0 === O(ia) && async function(e) {
                return fetch(`https://${yr.__attentive_domain}/d?attn_vid=${e.getId()}`).then((e => e.text()))
            }(e).then((t => {
                t.includes('true') && e.rotateId(), aa(24)
            })).catch((() => {
                aa(2)
            }))
        } catch (e) {
            aa(2)
        }
    }
    const ca = async () => {
        performance.mark(w.TagCreativesLoaded);
        const e = new _r;
        oa(e), (e => {
            const t = Ui(e),
                n = Object.values(fr);
            for (const e of Object.keys(t)) {
                const r = e.toLocaleLowerCase(),
                    i = r.substring(4);
                jr(r, Hi) && n.includes(i) && N(`${Vi}${i}`, t[e], {
                    expires: new Date(Date.now() + 18e5)
                })
            }
        })(yr.location.search);
        const t = await Di();
        (e => {
            if (e) {
                const {
                    cookieKey: t,
                    cookiePersistTimeInSeconds: n,
                    getCookieValue: r
                } = e, i = r();
                void 0 !== i && N(t, i, {
                    expires: mr(n)
                })
            }
        })(t.SET_GENERIC_COOKIE), ((e, t) => {
            if (e && t) {
                const {
                    key: e,
                    value: n
                } = t;
                N(e, n ? ? 'true', {
                    expires: gr()
                })
            }
        })(t.SHOULD_BLOCK_WITH_COOKIES, t.DISALLOWED_COOKIES), (e => {
            if (e) {
                const t = e.cookieKey || '__attentive_creativeFilter',
                    n = e.getCookieValue();
                void 0 !== n && N(t, n, {
                    expires: gr()
                })
            }
        })(t.SET_CREATIVE_FILTER_SESSION_COOKIE), (e => {
            if (e) {
                const t = e();
                t && N('__attentive_client_user_id', t)
            }
        })(t.ATTENTIVE_CLIENT_USER_ID);
        let n = {};
        var r;
        r = t.ON_TAG_INITIALIZATION, r ? .();
        const i = Pi(),
            a = Ni(t, e, i, 'marketing'),
            o = Ni(t, e, i, 'live-sms'),
            c = Ni(t, e, i, 'topBar'),
            u = async (e = {}, r = {}) => {
                performance.mark(w.FetchCreativesStart);
                const i = await ra(t, e);
                performance.mark(w.FetchCreativesEnd);
                const {
                    overlay: u,
                    support: s,
                    embedded: d
                } = i;
                u ? a.showCreatives(u, r) : '2' === yr.__attentive_cfg ? .lt && n.overlay && a.showCreatives(n.overlay, r), s && o.showCreatives(s, {
                    skipLoadingRestrictions: !0
                }), d && c.showCreatives(d, {
                    skipLoadingRestrictions: !0
                }), n = i
            },
            s = () => {
                a.hideCreatives()
            },
            d = async () => {
                ! function() {
                    const e = Yi();
                    N(qi, `${e+1}`, {
                        expires: gr()
                    })
                }(), s();
                const n = (e => {
                        const t = {
                            userID: e.getId()
                        };
                        if (location.href.includes('attn_creative_id=')) {
                            const {
                                attn_creative_id: e
                            } = Ui(location.href);
                            t.creativeID = parseInt(e, 10)
                        }
                        return t.targets = [], t.triggers = [], t
                    })(e),
                    r = {
                        email: null,
                        initiator: 'attn',
                        skipLoadingRestrictions: Boolean(n.creativeID) || yr.attn_mobile_app,
                        hideInitialView: '2' === yr.__attentive_cfg ? .lt
                    };
                await Ri(t.SHOULD_DELAY_CREATIVES_FETCH), u(n, r)
            };
        ((e = {}) => {
            yr.__attentive ? yr.__attentive = { ...yr.__attentive,
                ...e
            } : yr.__attentive = e
        })({
            show: d,
            hide: s,
            trigger: async (t, r, i, a, o) => {
                const c = {
                        customFilterParam: t,
                        anonymousID: r,
                        creativeID: a,
                        userID: e.getId(),
                        targets: ['overlay'],
                        triggers: ['standard']
                    },
                    s = {
                        email: i,
                        hideInitialView: Boolean(o),
                        skipLoadingRestrictions: !0,
                        previouslyLoaded: '2' === yr.__attentive_cfg ? .lt && !!n,
                        initiator: 'sdk'
                    };
                u(c, s)
            }
        }), d();
        return {
            triggerAddToCartCreative: () => {
                a.triggerAddToCartCreative()
            },
            reattachWaitlistButton: () => {
                a.reattachWaitlistButton()
            }
        }
    };
    let ua = null;
    const sa = '#attn-waitlist-trigger';
    const da = () => {
        let e, t, n = !1,
            r = !1;
        const i = async () => {
            if (!n) {
                n = !0;
                const {
                    triggerAddToCartCreative: r,
                    reattachWaitlistButton: i
                } = await ca();
                e = r, t = i
            }
        };
        async function a(e) {
            const {
                sku: n,
                subProductId: r,
                productId: i
            } = e, a = await (ua && (ua.disconnect(), ua = null), new Promise((e => {
                const t = document.querySelector(sa);
                if (t) return e(t);
                const n = setTimeout((() => {
                        ua ? .disconnect(), e(null)
                    }), 1e4),
                    r = new MutationObserver(((t, r) => {
                        const i = document.querySelector(sa);
                        i && (clearTimeout(n), r.disconnect(), ua = null, e(i))
                    }));
                ua = r, r.observe(document.body, {
                    childList: !0,
                    subtree: !0
                })
            }))).catch((() => null));
            if (a) {
                const {
                    evaluateEligibility: e
                } = Pn[v() ? 'shopify' : 'base'];
                if ((n || i) && r && e({
                        variantId: `${r}`
                    })) {
                    let e = s();
                    const c = (o = {
                        productId: `${n||i}`,
                        variantId: `${r}`
                    }, 'true' === s() ? .getAttribute('data-signup-complete') && g().includes(m(o)));
                    !e && t && (p(a), t(), e = s()), !e || a.getAttribute('data-product-id') === `${n||i}` && a.getAttribute('data-variant-id') === `${r}` || !0 !== e.disabled || c ? e && c && l(e) : function(e) {
                            const t = e.getAttribute('data-enabled-text');
                            t && (e.disabled = !1, e.innerText = t)
                        }(e),
                        function(e, t, n) {
                            e.setAttribute('data-product-id', t), e.setAttribute('data-variant-id', n), e.style.display = 'block'
                        }(a, `${n||i}`, `${r}`)
                } else p(a)
            }
            var o
        }
        return Tn({
            [at]: (e, t) => {
                const n = f();
                n && 'none' !== n.style.display && p(n);
                const {
                    clientConfiguration: a
                } = t.data;
                r = !0 === a.cc ? .pcve;
                !e || e && !e[je] || i()
            },
            [ot]: () => {
                i()
            },
            [st]: (e, {
                data: t,
                meta: n
            }) => {
                let i;
                i = t.items && Array.isArray(t.items) && t.items.length > 0 && 'object' == typeof t.items[0] ? t.items[0] : t;
                const {
                    sku: a,
                    subProductId: o,
                    price: c,
                    cartCurrency: u,
                    image: s,
                    name: d,
                    productId: l
                } = i;
                if (r && On && n ? .dataType === pt && d && c && s && (a || l)) {
                    const e = {
                            name: d,
                            image: s,
                            price: c,
                            sku: a || l,
                            cartCurrency: u,
                            variantId: o,
                            location: yr.location.href
                        },
                        t = yr.__attentive_domain,
                        n = yr.localStorage.getItem('attn_pdp');
                    let r = {};
                    if (n) {
                        r = JSON.parse(atob(n))
                    }
                    if (t) {
                        let n = (!0 === Array.isArray(r[t]) ? r[t] : []).filter((t => t.sku !== e.sku));
                        n.unshift(e), n.length > 3 && (n = n.slice(0, 3)), r[t] = n, yr.localStorage.setItem('attn_pdp', btoa(JSON.stringify(r)))
                    }
                }
                const f = C();
                if (f) {
                    f.getAttribute('data-product-price') || void 0 === c || (p = `${c}`, (v = f).setAttribute('data-product-price', p), v.style.display = 'block');
                    const e = h();
                    e && !0 === e.disabled && function(e) {
                        const t = e.getAttribute('data-enabled-text');
                        t && (e.disabled = !1, e.innerText = t)
                    }(e)
                }
                var v, p
            },
            [dt]: (t, {
                data: n,
                meta: r
            }) => {
                r ? .dataType === ft && 'function' == typeof e && e(), r ? .dataType === pt && a(n)
            }
        })
    };

    function la(e) {
        return function(t, n) {
            return {
                type: e,
                data: t,
                meta: n
            }
        }
    }
    const fa = la(at),
        va = la(ut),
        pa = la(ot),
        ma = la(ct),
        ga = la('uc'),
        ya = la('cd'),
        _a = la(st),
        ha = la(dt),
        Ea = la('imp');

    function Ca(e) {
        var t, n;
        return e && {
            name: e.name,
            category: e.category,
            image: e.productImage,
            price: null === (t = e.price) || void 0 === t ? void 0 : t.value,
            currency: null === (n = e.price) || void 0 === n ? void 0 : n.currency,
            quantity: e.quantity ? String(e.quantity) : '',
            productId: e.productId,
            subProductId: e.productVariantId
        }
    }

    function Ia(e) {
        return e && {
            items: e.map(Ca)
        }
    }

    function wa(e) {
        return e && {
            phone: e.phone,
            email: e.email
        }
    }

    function ba(e) {
        return e && {
            cartId: e.cartId,
            cartCoupon: e.cartCoupon
        }
    }
    var Aa = '_attn_';

    function Ta() {
        var e;
        try {
            var n = null;
            if (Sn) {
                var r = sessionStorage.getItem(Aa);
                n = r ? JSON.parse(r) : null
            }
            var i = function(e) {
                    if (!e) throw new Error(H);
                    try {
                        return JSON.parse(atob(e))
                    } catch (t) {
                        try {
                            return JSON.parse(e)
                        } catch (e) {
                            throw new Error(H)
                        }
                    }
                }(O(Aa)),
                a = i ? Object.keys(i).reduce((function(e, t) {
                    var n = JSON.parse(i[t]);
                    return e[t] = function(e) {
                        if (!e) return !0;
                        const t = 24 * e[Ut] * 60 * 60 * 1e3;
                        return e[xt] + t < Date.now()
                    }(n) ? null : n, e
                }), {}) : null;
            e = t(t({}, n), a)
        } catch (e) {
            throw new Error(H)
        }
        return e
    }

    function Sa(e) {
        try {
            Sn && sessionStorage.setItem(Aa, JSON.stringify(e));
            var t = Object.keys(e).reduce((function(t, n) {
                return Ht(e[n]) && (t[n] = JSON.stringify(e[n])), t
            }), {});
            return N(Aa, btoa(JSON.stringify(t)), {
                sameSite: 'strict',
                expires: 3650
            }), e
        } catch (e) {
            throw new Error(F)
        }
    }

    function Oa(e) {
        var t, n;
        if (e.data.clientConfiguration[rt]) return (t = {})[xt] = Date.now(), t[Mt] = Date.now(), t[Ut] = 3650, t[Ft] = !0, t.val = null !== (n = e.data.clientConfiguration[rt]) && void 0 !== n ? n : '', t
    }

    function La(e, n) {
        var r, i, a, o, c, u, s;

        function d(n, r) {
            var i, a, o, c = Date.now(),
                u = e[n];
            return (i = {})[n] = t(((a = {})[xt] = Ht(u) ? u[xt] : c, a[Mt] = c, a[Ut] = 3650, a[Ft] = !1, a), r), o = i, t(t({}, e), o)
        }
        switch (n.type) {
            case at:
                try {
                    var l = function(e) {
                        var n, r, i, a = Ta(),
                            o = Oa(e);
                        return t(t(t(t(((n = {})[vt] = 0, n[He] = '', n[je] = null, n[We] = null, n), a), ((r = {})[Be] = e.data.clientConfiguration.company, r[xe] = e.data.clientConfiguration.ceid, r)), Na(e.data.clientConfiguration)), ((i = {})[rt] = o, i[Fe] = (new Date).getTime(), i[it] = null, i))
                    }(n);
                    return (null === (u = window.__attentive_cfg) || void 0 === u ? void 0 : u.cxd) && function(e) {
                        N('__attentive_domain', e.data.clientConfiguration.company, {
                            expires: 7
                        }), N('__attentive_ceid', e.data.clientConfiguration.ceid, {
                            expires: 7
                        })
                    }(n), Sa(l)
                } catch (e) {
                    Sn && sessionStorage.removeItem(Aa), P(Aa);
                    var f = Oa(n);
                    return Sa(t(t(((r = {})[vt] = 0, r[He] = window.location.href, r[je] = null, r[We] = null, r[Be] = n.data.clientConfiguration.company, r[xe] = n.data.clientConfiguration.ceid, r), Na(n.data.clientConfiguration)), ((i = {})[rt] = f, i[Fe] = (new Date).getTime(), i[it] = null, i)))
                }
            case ot:
                return Sa(d(je, ((a = {
                    val: n.data.id
                })[Ut] = n.data.maxAge, a)));
            case ct:
                return Sa(t(t({}, e), n.data));
            case ut:
                return Sa(d(We, ((o = {
                    val: n.data.on || !1
                })[Ut] = n.data.maxAge || 365, o[Ft] = !0, o)));
            case dt:
                return window.location.href === e[He] && (null === (s = n.meta) || void 0 === s ? void 0 : s.dataType) !== vt ? e : Sa(t(t({}, e), ((c = {})[He] = window.location.href, c[vt] = 'number' == typeof e[vt] ? e[vt] + 1 : 1, c)));
            default:
                return e
        }
    }

    function Na(e) {
        var t, n, r, i, a = null === (n = e[Ze]) || void 0 === n ? void 0 : n[Qe],
            o = null === (r = e[Je]) || void 0 === r ? void 0 : r[Ot],
            c = null === (i = e[Je]) || void 0 === i ? void 0 : i[Lt];
        return (t = {})[Qe] = null != a && a, t[et] = null != o && o, t[tt] = null != c ? c : void 0, t
    }
    var Pa, Ra, ka = !1,
        Da = !1;

    function Ba(e) {
        var n = e.clientConfiguration,
            r = e.services,
            i = void 0 === r ? [] : r;
        if (ka) return Ra;

        function a(e) {
            if (e && e.type)
                if (Da) queueMicrotask((function() {
                    return a(e)
                }));
                else {
                    Da = !0;
                    try {
                        var t = {
                            dispatch: a
                        };
                        Pa = La(Pa, e);
                        for (var n = 0, r = i; n < r.length; n++) {
                            (0, r[n])(Pa, e, t)
                        }
                    } catch (e) {
                        jt(M, e)
                    } finally {
                        Da = !1
                    }
                }
        }
        return a(fa({
            clientConfiguration: n
        })), Ra = function(e) {
            function n(n) {
                return function(r) {
                    var i, a, o = {};
                    switch (n) {
                        case pt:
                            o = r ? t(t({}, Ia(r.items)), wa(r.user)) : null;
                            break;
                        case ft:
                            o = r ? t(t(t({}, Ia(r.items)), ba(r.cart)), wa(r.user)) : null;
                            break;
                        case mt:
                            o = r ? t(t(t(t({}, Ia(r.items)), ba(r.cart)), (a = r.order) && {
                                orderId: a.orderId
                            }), wa(r.user)) : null;
                            break;
                        case lt:
                            o = r ? t(t(t({}, ba(r.cart)), {
                                products: null === (i = Ia(r.items)) || void 0 === i ? void 0 : i.items
                            }), wa(r.user)) : null
                    }
                    e(_a(o || {}, {
                        source: ce,
                        dataType: n
                    }))
                }
            }
            var r, i = {
                version: k,
                analytics: {
                    enable: function(t) {
                        return e(va({
                            on: !0,
                            maxAge: (null == t ? void 0 : t.expires) || 365
                        }))
                    },
                    disable: function() {
                        return e(va({
                            on: !1
                        }))
                    },
                    track: function(e, t) {
                        var n = {
                            page_view: i.analytics.pageView,
                            product_view: i.analytics.productView,
                            add_to_cart: i.analytics.addToCart,
                            purchase: i.analytics.purchase,
                            identify: i.analytics.identify
                        };
                        n[e] && n[e](t)
                    },
                    addToCart: n(ft),
                    pageView: n(vt),
                    productView: n(pt),
                    purchase: n(mt),
                    identify: (r = wt, function(t) {
                        var n = {
                            phone: null == t ? void 0 : t.phone,
                            email: null == t ? void 0 : t.email
                        };
                        (null == t ? void 0 : t.externalIdentifiers) && N('__attentive_custom_ids', JSON.stringify(null == t ? void 0 : t.externalIdentifiers)), e(_a(n || {}, {
                            source: ce,
                            dataType: r
                        }))
                    }),
                    cartUpdated: n(lt)
                }
            };
            return window.dataLayer && window.__attentive_cfg && '1' === window.__attentive_cfg.gtm && window.dataLayer.push({
                event: 'attentive_loaded'
            }), i
        }(a), ka = !0, Ra
    }

    function xa() {
        return {
            [pe]: ee,
            [ge]: {
                availabilities: 'availabilities',
                catalogFields: 'catalogFields'
            }
        }
    }
    const Ma = {
        create: xa,
        explain: function(e) {
            if (e[pe] !== ee) throw new Error('incorrect enricher configuration type');
            const t = e[ge];
            return {
                type: 'JSON+LD Availability Enricher',
                desc: ['collects availability and catalog data from script[type="application/ld+json] where "type" is "Product" or "ProductGroup".', ...Object.entries(t).map((([e, t]) => `• reads "${e}" from "${t}" property`))]
            }
        },
        mappings: {
            product: {
                availabilities: 'availabilities',
                catalogFields: 'catalogFields'
            }
        }
    };

    function Ua(e) {
        const t = e[rt] && '' !== e[rt];
        return window.__attn_loaded_via_eat && t
    }

    function Fa(e) {
        var t;
        return (null === (t = null == e ? void 0 : e.meta) || void 0 === t ? void 0 : t.source) === ce
    }
    Ma.explain(Ma.create());
    var Ha = 'timeout',
        Va = 'cancelled';

    function ja(e, t, n, r) {
        var i;
        void 0 === t && (t = 1e4), void 0 === n && (n = 250), void 0 === r && (r = !0);
        var a = Number(new Date) + t,
            o = !1,
            c = n,
            u = new Promise((function t(u, s) {
                if (o) return s({
                    reason: Va
                });
                var d = e();
                d ? u({
                    result: d
                }) : Number(new Date) < a ? (i && clearTimeout(i), i = setTimeout(t, c, u, s), r && (c = Math.min(c + n / 4, 1e3))) : s({
                    reason: Ha
                })
            }));
        return u.cancel = function() {
            o || (o = !0)
        }, u
    }
    var Ga = function(e) {
        return '[object Object]' === Object.prototype.toString.call(e)
    };

    function qa(e, t) {
        if (void 0 === t && (t = []), 'function' == typeof e) return null;
        if (Ga(e)) {
            if (t.indexOf(e) >= 0) return null;
            t.push(e);
            for (var n = {}, r = 0, i = Object.entries(e); r < i.length; r++) {
                var a = i[r],
                    o = a[0],
                    c = a[1];
                n[o] = qa(c, t)
            }
            return n
        }
        return Array.isArray(e) ? e.map((function(e) {
            return qa(e, t)
        })) : e
    }
    var Ya = function(e, t) {
            var n;
            return (null === (n = t.querySelector(e)) || void 0 === n ? void 0 : n.textContent) || null
        },
        $a = function(e, t, n) {
            var r;
            return e || n instanceof Document ? e && (null === (r = n.querySelector(e)) || void 0 === r ? void 0 : r.getAttribute(t)) || null : n.getAttribute(t) || null
        },
        Wa = function(e, t, n) {
            var r = n.querySelector(e);
            if (r && t in r) {
                var i = r[t];
                if (null != i) return ''.concat(i)
            }
            return null
        };

    function Ka(e, t) {
        return Object.entries(e).reduce((function(e, n) {
            var r = n[0],
                i = n[1];
            return e[r] = function(e, t) {
                var n = null;
                if ('string' == typeof(n = 'string' == typeof e[Le] ? Wa(e[Te], e[Le], t) : 'string' == typeof e[Oe] ? $a(e[Te], e[Oe], t) : Ya(e[Te], t))) {
                    n = n.replace(/\n\t/g, '').trim();
                    var r = new RegExp(e[we] || '.*'),
                        i = n.match(r);
                    n = i ? i[0] : n
                }
                return n
            }(i, t), e
        }), {})
    }
    var Ja = {
        prop: function(e, t) {
            return t[e.target]
        },
        idx: function(e, t) {
            if (!(e.key < 0)) return e.target && t[e.target] ? t[e.target][Number(e.key)] : t[Number(e.key)];
            if (e.target) return t[e.target][t[e.target].length + e.key];
            if (Array.isArray(t)) return t[t.length + e.key]
        },
        exists: function(e, t) {
            if (Array.isArray(t[e.target])) return t[e.target].find((function(t) {
                return null != (null == t ? void 0 : t[e.key]) || Array.isArray(t) && (null == t ? void 0 : t.includes(e.key))
            }))
        },
        eq: function(e, t) {
            return Array.isArray(t[e.target]) ? t[e.target].find((function(t) {
                return t[e.key] === e.val
            })) : 'object' == typeof t[e.target] && t[e.target][e.key] === e.val ? t[e.target] : void 0
        }
    };

    function Xa(e, t) {
        var n = function(e) {
            for (var t = [], n = e.split(''), r = '.', i = '<', a = '>', o = !1, c = '', u = 0, s = n; u < s.length; u++) {
                var d = s[u];
                d !== i ? d !== a ? d !== r || o ? null != d && (c += d) : (t.push(c), c = '') : o = !1 : o = !0
            }
            return t.push(c), t
        }(e);
        return function(e) {
            var r = t || null;
            return 'object' != typeof e ? r : n.reduce((function(e, t) {
                if (e) {
                    var n = (a = /\[.*\]/.test(i = t), o = i.match(/\[(.*)\]/), c = i.match(/\["(.*)"\]/), u = i.match(/\[(-?\d*)\]/), s = i.match(/\[(\w*)="(.*)"\]/), d = a ? i.slice(0, i.indexOf('[')) : i, null != u && u[1] ? {
                        type: 'idx',
                        target: d,
                        key: Number(u[1])
                    } : s && s[1] && s[2] ? {
                        type: 'eq',
                        target: d,
                        key: s[1],
                        val: s[2]
                    } : c ? {
                        type: 'exists',
                        target: d,
                        key: c[1]
                    } : a && Array.isArray(o) ? {
                        type: 'exists',
                        target: d,
                        key: o[1]
                    } : {
                        type: 'prop',
                        target: d
                    });
                    return Ja[n.type](n, e) || r
                }
                var i, a, o, c, u, s, d;
                return r
            }), e)
        }
    }
    var za = function(e, t) {
            var n;
            return null === (n = t.querySelector(e)) || void 0 === n ? void 0 : n.innerHTML
        },
        Za = function(e, t) {
            var n;
            return null === (n = t.querySelector(e)) || void 0 === n ? void 0 : n.textContent
        },
        Qa = function(e, t, n) {
            var r;
            return e || n instanceof Document ? e ? null === (r = n.querySelector(e)) || void 0 === r ? void 0 : r.getAttribute(t) : void 0 : n.getAttribute(t)
        },
        eo = function(e, t, n) {
            var r = n.querySelector(e);
            if (r && t in r) {
                var i = r[t];
                if (null != i) return ''.concat(i)
            }
        };

    function to(e, t) {
        for (var n = {}, r = 0, i = Object.keys(e); r < i.length; r++) {
            var a = i[r],
                o = e[a];
            n[a] = ro(o, t)
        }
        return n
    }

    function no(e, t) {
        if ('string' == typeof e) {
            e = e.replace(/\n\t/g, '').trim();
            var n = new RegExp(t),
                r = e.match(n);
            return e = r ? r[0] : e
        }
    }

    function ro(e, t) {
        var n = null;
        if ('string' == typeof e[Le]) n = eo(e[Te], e[Le], t);
        else {
            if ('string' != typeof e[Oe]) {
                var r = Za(e[Te], t),
                    i = no(r, e[we] || '.*');
                if (!r || r === i) {
                    var a = za(e[Te], t),
                        o = no(a, e[we] || '.*');
                    if (a && a !== o) return o
                }
                return n = i
            }
            n = Qa(e[Te], e[Oe], t)
        }
        return no(n, e[we] || '.*')
    }
    var io = [];
    var ao = 512,
        oo = new Set(['ergobaby.attn.tv', 'ergobaby-us.attn.tv']);

    function co(e) {
        return e ? 'object' == typeof e && !Array.isArray(e) && '@graph' in e ? e['@graph'] || [] : Array.isArray(e) ? e : [e] : []
    }

    function uo(e) {
        for (var t = e.toLowerCase(), n = 0, r = Object.entries({
                instock: 'InStock',
                outofstock: 'OutOfStock',
                backorder: 'BackOrder',
                discontinued: 'Discontinued',
                limitedavailability: 'LimitedAvailability',
                instoreonly: 'InStoreOnly',
                madetoorder: 'MadeToOrder',
                onlineonly: 'OnlineOnly',
                preorder: 'PreOrder',
                presale: 'PreSale',
                reserved: 'Reserved',
                soldout: 'SoldOut'
            }); n < r.length; n++) {
            var i = r[n],
                a = i[0],
                o = i[1];
            if (t.includes(a)) return o
        }
        return 'InStock'
    }
    var so = 'attntv_mstore_';

    function lo(e) {
        var t = O(so + e);
        return t ? t.split(':')[0] : null
    }

    function fo(e) {
        return function(t) {
            return document.querySelector('meta['.concat(e, '="').concat(t, '"]'))
        }
    }

    function vo(e) {
        if (!e.includes('?')) return {};
        var t = e.slice(e.indexOf('?') + 1);
        return t ? t.split('&').reduce((function(e, t) {
            var n = t.split('='),
                r = n[0],
                i = n[1];
            return e[r] = i, e
        }), {}) : {}
    }

    function po(e) {
        return e && Number.isInteger(e) ? String((e / 100).toFixed(2)) : null
    }
    var mo = function(e) {
        var n, r, i, a;
        e || (e = function() {
            var e, t, n;
            if (_o()) {
                var r = null !== (t = null === (e = window.ShopifyAnalytics) || void 0 === e ? void 0 : e.meta) && void 0 !== t ? t : {},
                    i = r.selectedVariantId,
                    a = r.product,
                    o = r.currency,
                    c = void 0;
                if (i || (l = null === (n = null === window || void 0 === window ? void 0 : window.location) || void 0 === n ? void 0 : n.href, f = 'variant', i = vo(l)[f] || null || ''), a) {
                    var u = a.id,
                        s = a.variants,
                        d = a.type;
                    return s && 'string' == typeof i && i.length > 0 ? c = s.find((function(e) {
                        return String(e.id) === i
                    })) : s && s.length > 0 && (c = s[0]), {
                        id: u,
                        type: d,
                        selectedVariantId: i,
                        selectedVariant: c || void 0,
                        currency: o
                    }
                }
            }
            var l, f;
            return null
        }());
        var o = function() {
                var e;
                if (function() {
                        var e;
                        return Boolean(null === (e = window.Shopify) || void 0 === e ? void 0 : e.checkout)
                    }()) return null === (e = window.Shopify) || void 0 === e ? void 0 : e.checkout
            }(),
            c = {};
        if (null != e && (c = {
                currency: e.currency,
                category: e.type,
                sku: String(e.id),
                subProductId: e.selectedVariantId
            }, null != e.selectedVariant)) {
            var u = e.selectedVariant,
                s = u.id,
                d = u.price,
                l = u.name;
            c = t(t({}, c), {
                name: l,
                price: po(d),
                subProductId: String(s)
            })
        }
        return null != o && (c = t({
            uid: String(o.customer_id),
            orderId: String(o.order_id),
            cartTotal: o.total_price,
            email: o.email,
            phone: null === (n = o.billing_address) || void 0 === n ? void 0 : n.phone,
            cartCoupon: null === (r = null == o ? void 0 : o.discount) || void 0 === r ? void 0 : r.code,
            cartDiscount: null === (i = null == o ? void 0 : o.discount) || void 0 === i ? void 0 : i.amount,
            cartCurrency: null == o ? void 0 : o.currency,
            items: null === (a = o.line_items) || void 0 === a ? void 0 : a.map((function(e) {
                return {
                    name: e.title,
                    price: e.price,
                    quantity: String(e.quantity),
                    image: e.image_url,
                    sku: e.product_id,
                    subProductId: e.variant_id
                }
            }))
        }, c)), c
    };
    var go = function() {
            var e, t;
            if (_o()) {
                var n = (null !== (t = null === (e = window.ShopifyAnalytics) || void 0 === e ? void 0 : e.meta) && void 0 !== t ? t : {}).product;
                if (n) {
                    var r = n.variants;
                    if (r && r.length > 0) return r
                }
            }
            return []
        },
        yo = function(e) {
            return e.find((function(e) {
                return !!e
            }))
        };

    function _o() {
        return Boolean(Xa('ShopifyAnalytics.meta.product')(window))
    }
    var ho;

    function Eo() {
        var e, t, n, r = Boolean(Xa('attn_product')(window)) ? window.attn_product : void 0,
            i = function() {
                if (Boolean(Xa('attn_order')(window))) return window.attn_order
            }(),
            a = {};
        return null != r && (a = {
            currency: null === (e = r.price) || void 0 === e ? void 0 : e.currency,
            category: r.category,
            sku: r.productId,
            subProductId: r.productVariantId,
            name: r.name,
            image: r.productImage,
            quantity: r.quantity,
            price: null === (t = r.price) || void 0 === t ? void 0 : t.value
        }), null != i && (a = {
            cartTotal: i.orderTotal,
            email: i.email,
            phone: i.phone,
            orderId: i.orderId,
            items: null === (n = i.products) || void 0 === n ? void 0 : n.map((function(e) {
                return {
                    sku: e.id,
                    image: e.image,
                    name: e.name,
                    subProductId: e.variantId,
                    price: e.price,
                    quantity: e.quantity
                }
            }))
        }), a
    }
    var Co = ((ho = {}).jld = function(e) {
        var t = e[ge],
            n = document.querySelectorAll('script[type="application/ld+json"]');
        if (n.length > 0) {
            var r = {};
            return Array.from(n).some((function(e) {
                var t;
                try {
                    var n = JSON.parse(e.innerHTML);
                    if (n && 'product' === (null === (t = n['@type']) || void 0 === t ? void 0 : t.toLowerCase())) return r = n, !0
                } catch (e) {}
                return !1
            })), Object.keys(t).reduce((function(e, n) {
                var i = t[n];
                if ('string' == typeof i) {
                    var a = r[i];
                    a && ('object' != typeof a ? e[n] = a : 'object' == typeof a && a[n] && (e[n] = a[n]))
                }
                return e
            }), {})
        }
        return {}
    }, ho[ee] = function(e) {
        var n = document.querySelectorAll('script[type="application/ld+json"]'),
            r = 0;
        if (0 === n.length) return {};
        var a = {},
            o = [],
            c = function(e) {
                for (var t = new Set, n = 0, r = e; n < r.length; n++) {
                    var i = r[n];
                    try {
                        for (var a = co(JSON.parse(i.innerHTML)), o = 0, c = a; o < c.length; o++) {
                            var u = c[o];
                            if ('BreadcrumbList' === u['@type'] && 'itemListElement' in u) {
                                var s = u.itemListElement;
                                if (Array.isArray(s)) {
                                    var d = S(s);
                                    d && t.add(d)
                                }
                            }
                        }
                    } catch (e) {}
                }
                return Array.from(t)
            }(Array.from(n));
        Array.from(n).forEach((function(e) {
            try {
                var t = JSON.parse(e.innerHTML);
                if (!t) return;
                co(t).forEach((function(e) {
                    var t, n = null === (t = e['@type']) || void 0 === t ? void 0 : t.toLowerCase();
                    if ('product' === n || 'productgroup' === n) {
                        o.push({
                            schema: e
                        });
                        var i = function(e) {
                            var t = {};

                            function n(e) {
                                if (e.offers)
                                    for (var n = e.sku ? String(e.sku) : void 0, i = 0, a = Array.isArray(e.offers) ? e.offers : [e.offers]; i < a.length; i++) {
                                        var o = a[i];
                                        if (o.availability) {
                                            r++;
                                            var c = o.sku ? String(o.sku) : void 0;
                                            c ? t[c] = uo(o.availability) : n ? t[n] = uo(o.availability) : t[''] = uo(o.availability)
                                        }
                                    }
                            }
                            if ('ProductGroup' === e['@type']) {
                                if (Array.isArray(e.hasVariant))
                                    for (var i = 0, a = e.hasVariant; i < a.length; i++) {
                                        n(a[i])
                                    }
                            } else n(e);
                            return t
                        }(e);
                        Object.assign(a, i)
                    }
                })), r > 1 && a[''] && delete a['']
            } catch (e) {}
        }));
        var u = {
                availabilities: JSON.stringify(function(e) {
                    var t = Object.keys(e);
                    if (t.length <= 50) return e;
                    for (var n = t.sort((function() {
                            return Math.random() - .5
                        })).slice(0, 50), r = {}, i = 0, a = n; i < a.length; i++) {
                        var o = a[i];
                        r[o] = e[o]
                    }
                    return r
                }(a))
            },
            s = window.__attentive_domain;
        if (!s || !oo.has(s)) return u;
        for (var d = function(e) {
                for (var t = {}, n = 0, r = e; n < r.length; n++) {
                    var i = r[n],
                        a = I(i.schema);
                    t[a] || (t[a] = []), t[a].push(i)
                }
                return t
            }(o), l = {}, f = 0, v = Object.entries(d); f < v.length; f++) {
            var p = v[f],
                m = p[0],
                g = p[1];
            try {
                var y = E(g, c);
                y && (l[m] = y)
            } catch (e) {}
        }
        var _ = Object.keys(l);
        if (_.length > 0) {
            var h = _.find((function(e) {
                return '' !== e
            })) || _[0];
            u.catalogFields = JSON.stringify(l[h])
        }
        return u;

        function E(e, t) {
            var n = e.find((function(e) {
                return function(e) {
                    var t = !!(e.name && 'string' == typeof e.name && e.name.trim().length > 0);
                    if (!t) return !1;
                    return !0
                }(e.schema)
            }));
            if (!n) return null;
            var r = n.schema,
                i = r.name || '',
                a = r.description || '';
            i.length > ao && (i = i.slice(0, ao)), a.length > ao && (a = a.slice(0, ao));
            for (var o = {
                    productId: I(r),
                    name: i,
                    description: a,
                    images: b(r.image || void 0),
                    categories: T(r, t),
                    brand: A(r.brand || void 0),
                    variants: {}
                }, c = [], u = 0, s = e; u < s.length; u++) {
                var d = s[u];
                'ProductGroup' === d.schema['@type'] ? Array.isArray(d.schema.hasVariant) && c.push.apply(c, d.schema.hasVariant) : c.push(d.schema)
            }
            for (var l = new Set, f = 0, v = c; f < v.length; f++) {
                var p = v[f],
                    m = w(p);
                m && (l.has(m) || (C(p, o), l.add(m)))
            }
            return o
        }

        function C(e, t) {
            var n = w(e);
            if (null != n) {
                var r;
                (r = !e.sku ? t.name : e.name || t.name).length > ao && (r = r.slice(0, ao));
                var i = e.description || '';
                i.length > ao && (i = i.slice(0, ao));
                var a = {
                    name: r,
                    description: i,
                    price: 0,
                    availability: 'InStock'
                };
                if (e.offers) {
                    var o = function(e, t) {
                        return e.find((function(e) {
                            return e.sku === t
                        })) || e[0] || null
                    }(Array.isArray(e.offers) ? e.offers : [e.offers], n);
                    o && (o.price && (a.price = function(e) {
                        if ('number' == typeof e) return e;
                        var t = parseFloat(String(e).replace(/[^\d.-]/g, ''));
                        return isNaN(t) ? 0 : t
                    }(o.price)), o.availability && (a.availability = uo(o.availability)))
                }
                t.variants[n] = a
            }
        }

        function I(e) {
            return String(e.productID || e.sku || '')
        }

        function w(e) {
            if (e.offers) {
                var t = (Array.isArray(e.offers) ? e.offers : [e.offers]).find((function(e) {
                    return e.sku
                }));
                if (null == t ? void 0 : t.sku) return String(t.sku)
            }
            return e.sku ? String(e.sku) : e.gtin ? String(e.gtin) : ''
        }

        function b(e) {
            return e ? (Array.isArray(e) ? e : [e]).filter((function(e) {
                return 'string' == typeof e && e.trim().length > 0
            })) : []
        }

        function A(e) {
            if (e) return 'string' == typeof e ? e : 'object' == typeof e && e.name ? e.name : void 0
        }

        function T(e, t) {
            var n = [];
            if (e.category) {
                var r = Array.isArray(e.category) ? e.category : [e.category];
                n.push.apply(n, r.map((function(e) {
                    return String(e)
                })))
            }
            return n.push.apply(n, t), i([], new Set(n))
        }

        function S(e) {
            return e.map((function(e) {
                var n = e.name;
                return !n && e.item && 'object' == typeof e.item && e.item.name && (n = e.item.name), t(t({}, e), {
                    name: n
                })
            })).filter((function(e) {
                return e && e.name && ! function(e) {
                    if ('string' != typeof e) return !1;
                    var t = e.toLowerCase();
                    if ('home' === t || 'homepage' === t) return !0;
                    return !1
                }(e.name)
            })).sort((function(e, t) {
                return (e.position || 0) - (t.position || 0)
            })).map((function(e) {
                return e.name
            })).join(' > ')
        }
    }, ho.met = function(e) {
        for (var n = {}, r = Object.entries(t({}, e[ge])), i = fo('property'), a = fo('name'), o = fo('itemprop'), c = 0, u = r; c < u.length; c++) {
            var s = u[c],
                d = s[0],
                l = s[1];
            if ('string' == typeof l) {
                var f = i(l) || a(l) || o(l);
                f && (n[d] = f.getAttribute('content'))
            }
        }
        return n
    }, ho.shp = function(e, t) {
        var n;
        return (null == e ? void 0 : e[ke]) && (n = function(e, t) {
            var n = [],
                r = go();
            return null == e || e.forEach((function(e) {
                    var i = (0, Co[e[pe]])(e, t),
                        a = function(e, t) {
                            return t.find((function(t) {
                                return String(t.id) === e
                            }))
                        }(null == i ? void 0 : i.subProductId, r);
                    a && n.push(a)
                })), n.push(r[0]),
                function(e) {
                    var t, n;
                    if (_o()) {
                        var r = null !== (n = null === (t = window.ShopifyAnalytics) || void 0 === t ? void 0 : t.meta) && void 0 !== n ? n : {},
                            i = r.product,
                            a = r.currency;
                        if (i) return {
                            id: i.id,
                            type: i.type,
                            selectedVariantId: ''.concat((null == e ? void 0 : e.id) || ''),
                            selectedVariant: e || void 0,
                            currency: a
                        }
                    }
                    return null
                }(yo(n))
        }(e[ke], t)), mo(n)
    }, ho.ltc = function() {
        return {
            email: lo('email'),
            phone: lo('phone'),
            cartCoupon: lo('cartCoupon')
        }
    }, ho.dsp = function(e, t) {
        var n, r = e[ge],
            i = e.cs;
        if (null != i && e[Ae]) {
            var a = document.querySelectorAll(i),
                o = Array.from(a).map((function(e) {
                    return to(r, e)
                }));
            return (n = {})[e[Ae] || ''] = o, n
        }
        return t && t.trigger && t.trigger[Ne] ? to(r, t.trigger[Ne]) : to(r, document)
    }, ho.wsp = function(e) {
        var t, n = e[ge];
        return t = e[Ne] ? Xa(e[Ne] || '')(window) : window, Object.entries(n).reduce((function(e, n) {
            var r = n[0],
                i = n[1];
            return e[r] = Xa(i || '', null)(t), e
        }), {})
    }, ho.dls = function(e, t) {
        var n;
        if (!window.dataLayer || !Array.isArray(window.dataLayer)) return {};
        var r = {},
            i = ((n = {})[lt] = [], n[pt] = ['viewitem', 'viewcontent'], n[ft] = ['addtocart'], n[mt] = ['purchase'], n[_t] = [], n.i = [], n[wt] = [], n);
        if ((null == t ? void 0 : t.dataType) && t.dataType in i) {
            var a = i[t.dataType],
                o = window.dataLayer.find((function(e) {
                    if (function(e) {
                            return 'object' == typeof e
                        }(e) && 'string' == typeof(null == e ? void 0 : e.event)) {
                        var t = e.event.toLowerCase().replace(/[^a-z]/gi, '');
                        return a.includes(t) && !io.includes(e)
                    }
                    return !1
                }));
            o && (io.push(o), r = 'object' == typeof(null == o ? void 0 : o.ecommerce) ? o.ecommerce : o)
        }
        return r
    }, ho.wce = Eo, ho.cmps = function(e, t) {
        for (var n, r = {}, i = 0, a = Object.entries(e[ge] || {}); i < a.length; i++) {
            var o = a[i],
                c = o[0],
                u = o[1];
            if (u)
                for (var s = 0, d = u; s < d.length; s++) {
                    var l = d[s],
                        f = null;
                    if ('dsp' === l[pe]) {
                        var v = document,
                            p = null === (n = null == t ? void 0 : t.trigger) || void 0 === n ? void 0 : n[Ne];
                        if ('string' == typeof p) {
                            var m = document.querySelector(p);
                            null != m && (v = null != m ? m : document)
                        } else p instanceof HTMLElement && (v = p);
                        f = ro(l, v)
                    } else 'wsp' === l[pe] ? f = Xa(l[Se], null)(window) : 'qpsp' === l[pe] && (f = new URLSearchParams(location.search).get(l[Re]));
                    if (f) {
                        r[c] = f;
                        break
                    }
                }
        }
        return r
    }, ho.crt = function(e) {
        var t = e.pf,
            n = e.rs,
            r = e.ps,
            i = document.querySelector(n);
        return i ? function(e, t, n) {
            var r = n.querySelectorAll(t);
            return {
                items: Array.from(r).map((function(t) {
                    return Ka(e, t)
                }))
            }
        }(t, r, i) : {}
    }, ho);
    var Io = function(e, t) {
        var n = t && t[ge] || {},
            r = i(i([], ['availabilities', 'cartCoupon', 'cartDiscount', 'cartTotal', 'catalogFields', 'category', 'currency', 'email', 'image', 'items', 'name', 'orderId', 'phone', 'price', 'productId', 'quantity', 'sku', 'subProductId', 'uid']), Object.keys(n)),
            a = ['*'];
        return 'object' == typeof e.enr && a.push.apply(a, Object.keys(e.enr)),
            function(e) {
                for (var t = {}, i = 0, o = r; i < o.length; i++)
                    for (var c = o[i], u = 0, s = n[c] || a; u < s.length; u++) {
                        var d = s[u];
                        '*' !== d || t[c] || (t[c] = null == e ? void 0 : e.trigger[c]), e[d] && e[d][c] && !t[c] && (t[c] = e[d][c])
                    }
                if (e.trigger)
                    for (var l = 0, f = Object.keys(e.trigger); l < f.length; l++) {
                        t[c = f[l]] || (t[c] = null == e ? void 0 : e.trigger[c])
                    }
                for (var v = 0, p = r; v < p.length; v++) {
                    t[c = p[v]] || delete t[c]
                }
                return t
            }
    };

    function wo(e) {
        var t = e.split('.');
        return function(e) {
            var n = {};
            if ('object' == typeof e) {
                for (var r = 0, i = t; r < i.length; r++) {
                    var a = i[r];
                    n = e[a] ? e[a] : e
                }
                return n
            }
        }
    }

    function bo(e, t) {
        var n, r, i = null;
        if (Array.isArray(t)) i = t.map((function(t) {
            return bo(e, t)
        }));
        else if (null !== t && 'object' == typeof t && e[ge]) {
            for (var a = 0, o = Object.keys(t); a < o.length; a++) {
                var c = o[a];
                e[ge][c] && t[c] && (t[c] = (n = e[ge][c], r = t[c], n.reduce(Ao, r)))
            }
            i = t
        }
        return i
    }

    function Ao(e, t) {
        switch (t.type) {
            case oe:
                return function(e, t) {
                    for (var n = t, r = 0, i = e.cfg; r < i.length; r++) {
                        var a = i[r];
                        n = n.replace(new RegExp(a[0], 'g'), a[1])
                    }
                    return n
                }(t, e);
            case ae:
                return function(e, t) {
                    for (var n = t, r = 0, i = e.cfg; r < i.length; r++) {
                        var a = i[r],
                            o = a[0],
                            c = a[1];
                        if (o >= 0) n = n.slice(0, o) + c + n.slice(o);
                        else if (-1 === o) n = n.slice(o + 1) + c;
                        else {
                            var u = n.slice(0, n.length + o),
                                s = n.slice(o);
                            n = u + c + s
                        }
                    }
                    return n
                }(t, e);
            case ie:
                return function(e, t) {
                    for (var n = t, r = 0, i = e.cfg; r < i.length; r++) {
                        var a = i[r];
                        n = n.slice(a[0], a[1])
                    }
                    return n
                }(t, e);
            default:
                return e
        }
    }

    function To(e, n, r) {
        var i = (e || Object.keys(n[le] || {})).reduce((function(e, i) {
                var a, o, c = null === (a = n[le]) || void 0 === a ? void 0 : a[i];
                if (!c) return e;
                switch (c[pe]) {
                    case ne:
                        var u = function(e) {
                            function n(t) {
                                return Object.keys(e[ge]).reduce((function(t, n) {
                                    if (null == n ? void 0 : n.includes('.')) {
                                        var r = e[ge][n],
                                            i = Xa(n)(t);
                                        i && (t[r] = i)
                                    } else if (null == t ? void 0 : t[n]) {
                                        if ((r = e[ge][n]) === n) return t;
                                        t[r] = t[n], delete t[n]
                                    }
                                    return t
                                }), t)
                            }
                            var r = e[ve];
                            return function(e) {
                                return r.reduce((function(e, t) {
                                    if (e[t]) e[t] = n(e[t]);
                                    else if (t.includes('.')) {
                                        var r = Xa(t, null)(e);
                                        Array.isArray(r) && r.forEach((function(e) {
                                            e && n(e)
                                        }))
                                    }
                                    return e
                                }), t({}, e))
                            }
                        }(c);
                        return e = u(r);
                    case re:
                        u = (o = c, function(e) {
                            for (var t = 0, n = o[ve]; t < n.length; t++) {
                                var r = n[t];
                                if (r.includes('.')) {
                                    var i = bo(o, Xa(r)(e));
                                    wo(r)(i)
                                } else e[r] = bo(o, Xa(r)(e))
                            }
                            return e
                        });
                        return e = u(r);
                    default:
                        return e
                }
            }), t({}, r)),
            a = (e || Object.keys(n[le] || {})).reduce((function(e, t) {
                var i, a = null === (i = n[le]) || void 0 === i ? void 0 : i[t];
                if (!a) return e;
                if (a[pe] === te) {
                    var o = Io(n, a);
                    return e.transformed = o(r), e
                }
                return e
            }), t({}, i));
        return a
    }

    function So(e, n, r) {
        var i;
        if ((null === (i = n.meta) || void 0 === i ? void 0 : i.dataType) === pt) {
            if (e && e[de]) Object.values(e[de]).some((function(e) {
                return e[pe] === ee
            })) || (e[de].jlda = xa());
            if (r && r[de]) Object.values(r[de]).some((function(e) {
                return e === ee
            })) || r[de].push('jlda')
        }
        var a, o = r || {},
            c = function(t) {
                var n = qa(t);
                return To(o[le], e, n)
            }((a = {
                trigger: n.data
            }, function(e, n, r, i) {
                var a = (e || Object.keys(n.enr || {})).reduce((function(e, a) {
                    var o, c = null === (o = n[de]) || void 0 === o ? void 0 : o[a];
                    if (!c) return e;
                    var u = c[pe],
                        s = Co[u];
                    return s && (r[a] = s(c, i)), t(t({}, e), r)
                }), r);
                return a
            }(o[de], e, a, n.meta))),
            u = c.trigger;
        return c.transformed || u
    }
    var Oo = 12e4;

    function Lo(e, t) {
        return n(this, 0, void 0, (function() {
            var n, i, a;
            return r(this, (function(r) {
                switch (r.label) {
                    case 0:
                        return [4, ja((function() {
                            var e;
                            return Boolean(null === (e = window.ShopifyAnalytics) || void 0 === e ? void 0 : e.meta)
                        }), Oo).catch((function() {}))];
                    case 1:
                        return r.sent(), 'product' === Xa('ShopifyAnalytics.meta.page.pageType')(window) && (n = pt, i = mo(), a = function(r) {
                            return t(ya(r, {
                                trigger: {
                                    id: e[fe]
                                },
                                source: X,
                                dataType: n
                            }))
                        }, i && a(i)), [2]
                }
            }))
        }))
    }

    function No(e, t) {
        return '*' === e || (new RegExp(e).test(t || '') || (null == t ? void 0 : t.includes(e)) || !1)
    }
    var Po = '[0-9]+\\/checkouts\\/\\w+\\/thank_you';

    function Ro(e, t) {
        return n(this, 0, void 0, (function() {
            var n, i, a;
            return r(this, (function(r) {
                return ('thank_you' === Xa('Shopify.Checkout.step')(window) || No(Po, window.location.href)) && (n = mt, i = mo(), a = function(r) {
                    return t(ya(r, {
                        trigger: {
                            id: e[fe]
                        },
                        source: X,
                        dataType: n
                    }))
                }, i && a(i)), [2]
            }))
        }))
    }

    function ko(e, t) {
        var n = function(e) {
            var t = Object.entries(e);
            return function(e, n) {
                for (var r = n[0], i = n[1], a = 0, o = t; a < o.length; a++) {
                    var c = o[a],
                        u = c[0],
                        s = c[1];
                    if (s === r) e[u] = Mo(i);
                    else if (Array.isArray(s) && s.includes(r)) {
                        if (Object.keys(e).includes(u) && null != e[u]) return e;
                        e[u] = Mo(i)
                    } else 'string' == typeof s && Do.test(s) && new RegExp(Bo(s)).test(r) && (e[u] = Mo(i))
                }
                return e
            }
        }(e);
        return function(e) {
            return Object.entries(e).reduce(n, {})
        }
    }
    var Do = /^\/.*\/$/;

    function Bo(e) {
        return e.substring(1, e.length - 1)
    }
    var xo = /^\[.*\]$/;

    function Mo(e) {
        if (!xo.test(e)) return e;
        try {
            return JSON.parse(e)
        } catch (t) {
            return e
        }
    }
    var Uo = function(e) {
        return function(t) {
            return No(e, t.name)
        }
    };

    function Fo(e) {
        var t = e.pluginConfig,
            n = t[_e],
            r = t[he],
            i = Object.entries(r).reduce((function(e, t) {
                var n = t[0],
                    r = t[1];
                return r && (e[r] = n), e
            }), {});
        return function(e) {
            var r = vo(decodeURIComponent(e.name)),
                a = r[n],
                o = i[a];
            if (o) {
                var c = function(e, t) {
                    var n = e[ye],
                        r = n[Ee],
                        i = t in n ? n[t] : r,
                        a = e[ge],
                        o = null != i ? i[ge] : null;
                    return null != o && o in a ? ko(a[o]) : function() {}
                }(t, o)(r);
                if (c) return ya(c, {
                    source: t[me],
                    trigger: {
                        id: t[fe]
                    },
                    dataType: o
                })
            }
            return null
        }
    }

    function Ho(e) {
        return {
            type: J,
            parse: Fo({
                pluginConfig: e
            }),
            shouldParse: Uo(e[Ce])
        }
    }
    var Vo = {
        category: 'pr\\dca',
        currency: '^cu$',
        name: 'pr\\dnm',
        orderId: '^ti$',
        cartTotal: '^tr$',
        price: 'pr\\dpr',
        quantity: 'pr\\dqt',
        sku: 'pr\\did'
    };

    function jo(e) {
        var n = e.pluginConfig,
            r = n[_e],
            i = n[he],
            a = Object.entries(i).reduce((function(e, t) {
                var n = t[0],
                    r = t[1];
                return r && (Array.isArray(r) ? r.forEach((function(t) {
                    return e[t.toLowerCase()] = n
                })) : e[r.toLowerCase()] = n), e
            }), {});
        return function(e) {
            var i, o, c, u, s, d, l, f = vo(decodeURIComponent(e.name));
            if ('string' == typeof r) c = null === (i = f[r]) || void 0 === i ? void 0 : i.toLowerCase(), u = a[c];
            else if (Array.isArray(r))
                for (var v = 0, p = r; v < p.length; v++) {
                    var m = p[v];
                    if (f[m] && (c = null === (o = f[m]) || void 0 === o ? void 0 : o.toLowerCase(), u = a[c])) break
                }
            if (u) {
                if (!n[ye][Ee] && !(u in n[ye])) return null;
                var g = Vo;
                n[ge] && (g = t(t({}, g), n[ge]));
                var y = (s = g, d = f, l = {}, Object.entries(s).forEach((function(e) {
                        var t = e[0],
                            n = e[1];
                        l[t] || (l[t] = []), Object.entries(d).forEach((function(e) {
                            var r = e[0],
                                i = e[1];
                            new RegExp(n, 'i').test(r) && l[t].push(i)
                        }))
                    })), l),
                    _ = function(e) {
                        var n = {},
                            r = [];
                        Object.entries(e).forEach((function(e) {
                            var t = e[0],
                                i = e[1];
                            1 === i.length ? n[t] = i[0] : i.forEach((function(e, n) {
                                e && (r[n] || (r[n] = {}), r[n][t] = e)
                            }))
                        })), r.length ? r.forEach((function(e, i) {
                            r[i] = t(t({}, e), n)
                        })) : r.push(t({}, n));
                        return r
                    }(y),
                    h = void 0;
                if (_ && (h = u === mt ? {
                        items: _
                    } : t({}, _[0])), h) return ya(h, {
                    source: n[me],
                    trigger: {
                        id: n[fe]
                    },
                    dataType: u
                })
            }
            return null
        }
    }
    var Go = function(e) {
            return Array.isArray(e) ? e : [e]
        },
        qo = function(e) {
            return Object.entries(e).reduce((function(e, t) {
                var n = t[0],
                    r = t[1];
                return r && Go(r).forEach((function(t) {
                    return e[t.toLowerCase()] = n
                })), e
            }), {})
        },
        Yo = function(e) {
            return Object.entries(e || {}).reduce((function(e, t) {
                var n = t[0],
                    r = t[1];
                return r && Go(r).forEach((function(t) {
                    return e[t] = n
                })), e
            }), {})
        };
    var $o = function(e, t, n) {
            for (var r = 0, i = n; r < i.length; r++) {
                var a = i[r];
                if (Object.prototype.hasOwnProperty.call(t, a)) {
                    var o = t[a];
                    if (Array.isArray(o) || 'object' == typeof o) return Go(o)
                }
            }
            for (var c = [JSON.parse(JSON.stringify(e) || '{}')]; c.length > 0;) {
                var u = c.shift();
                if ('object' == typeof u && null !== u) {
                    var s = Object.keys(u).find((function(e) {
                        return n.includes(e)
                    }));
                    if (s) {
                        var d = u[s];
                        if (delete u[s], Array.isArray(d)) return d;
                        if ('object' == typeof d && null !== d) return [d]
                    } else
                        for (var a in u) c.push(u[a])
                }
            }
            return []
        },
        Wo = function(e, t, n) {
            var r = {};
            return t.forEach((function(t) {
                var i = n[t] || t;
                if (null == t ? void 0 : t.includes('.')) {
                    var a = Xa(t)(e);
                    a && (r[i] = a)
                } else(null == e ? void 0 : e[t]) && (r[i] = null == e ? void 0 : e[t])
            })), r
        };

    function Ko(e) {
        var n = e.pluginConfig,
            r = {
                category: ['item_category'],
                image: ['imageUrl'],
                name: ['title', 'item_name', 'productName'],
                price: ['variantPrice', 'productPrice'],
                currency: ['variantCurrency', 'productCurrency', 'currencyCode'],
                quantity: ['orderQuantity'],
                productId: ['id', 'item_id', 'product_id'],
                subProductId: ['variantSku', 'variantId', 'variant_id', 'subproduct_id'],
                cartCoupon: ['purchase.actionField.coupon'],
                cartTotal: ['purchase.actionField.subtotal', 'purchase.actionField.subtotalWithShipping'],
                cartCurrency: ['currency'],
                orderId: ['transaction_id', 'order_id']
            },
            i = n[he],
            a = Go(n[Ae]),
            o = qo(i),
            c = function(e) {
                var t = [];
                t.push.apply(t, Object.keys(e));
                for (var n = 0, r = Object.keys(e); n < r.length; n++) {
                    var i = r[n],
                        a = Go(e[i]);
                    t.push.apply(t, a)
                }
                return t
            }(n[ge] || r),
            u = Yo(n[ge] || r),
            s = {};
        return function() {
            var e, r = null;
            return Array.isArray(window.dataLayer) ? (null === (e = window.dataLayer) || void 0 === e || e.forEach((function(e) {
                var i, d, l = (null == e ? void 0 : e.value) && 'object' == typeof e.value ? e.value : e,
                    f = null == l ? void 0 : l['gtm.uniqueEventId'];
                if (!f || !Object.prototype.hasOwnProperty.call(s, f)) {
                    s[f] = 'processed';
                    var v = (null == l ? void 0 : l.event) || (null == l ? void 0 : l[1]) || 'cannot process';
                    if ('string' == typeof v) {
                        'ecommerce' === (null == v ? void 0 : v.toLowerCase()) && (v = (null === (i = null == l ? void 0 : l.eventDescription) || void 0 === i ? void 0 : i.toLowerCase()) || (null === (d = null == l ? void 0 : l.eventName) || void 0 === d ? void 0 : d.toLowerCase()) || 'cannot process');
                        var p, m = (null == v ? void 0 : v.toLowerCase()) || '',
                            g = o[m] || o[null == m ? void 0 : m.replace(/ /g, '_')];
                        if (!g) {
                            var y = null == l ? void 0 : l.eventAction;
                            if ('string' == typeof y) {
                                var _ = (null == y ? void 0 : y.toLowerCase()) || '';
                                g = o[_] || o[null == _ ? void 0 : _.replace(/ /g, '_')]
                            }
                        }
                        if (g) {
                            'event' === (null == l ? void 0 : l[0]) ? p = null == l ? void 0 : l[2]: (null == l ? void 0 : l.ecommerce) ? p = null == l ? void 0 : l.ecommerce : (null == l ? void 0 : l.ecommerceGA4) ? p = null == l ? void 0 : l.ecommerceGA4 : (null == l ? void 0 : l[''.concat(v, 'Data')]) && (p = null == l ? void 0 : l[''.concat(v, 'Data')]);
                            var h = $o(p, l, a);
                            h.length;
                            var E = Wo(t(t({}, p), l), c, u),
                                C = h.map((function(e) {
                                    return Wo(e, c, u)
                                }));
                            E = t(g !== mt ? t({}, C[0]) : {
                                items: C
                            }, E), r = ya(E, {
                                source: n[me],
                                trigger: {
                                    id: n[fe]
                                },
                                dataType: g
                            })
                        }
                    }
                }
            })), r || null) : null
        }
    }

    function Jo(e, t) {
        var n, r, i, a;
        void 0 === t && (t = 0);
        var o = 3 & e.length,
            c = e.length - o,
            u = 3432918353,
            s = 461845907;
        for (n = t, a = 0; a < c;) i = 255 & e.charCodeAt(a) | (255 & e.charCodeAt(++a)) << 8 | (255 & e.charCodeAt(++a)) << 16 | (255 & e.charCodeAt(++a)) << 24, ++a, n = 27492 + (65535 & (r = 5 * (65535 & (n = (n ^= i = (65535 & (i = (i = (65535 & i) * u + (((i >>> 16) * u & 65535) << 16) & 4294967295) << 15 | i >>> 17)) * s + (((i >>> 16) * s & 65535) << 16) & 4294967295) << 13 | n >>> 19)) + ((5 * (n >>> 16) & 65535) << 16) & 4294967295)) + ((58964 + (r >>> 16) & 65535) << 16);
        switch (i = 0, o) {
            case 3:
                i ^= (255 & e.charCodeAt(a + 2)) << 16;
            case 2:
                i ^= (255 & e.charCodeAt(a + 1)) << 8;
            case 1:
                n ^= i = (65535 & (i = (i = (65535 & (i ^= 255 & e.charCodeAt(a))) * u + (((i >>> 16) * u & 65535) << 16) & 4294967295) << 15 | i >>> 17)) * s + (((i >>> 16) * s & 65535) << 16) & 4294967295
        }
        return n ^= e.length, n = 2246822507 * (65535 & (n ^= n >>> 16)) + ((2246822507 * (n >>> 16) & 65535) << 16) & 4294967295, n = 3266489909 * (65535 & (n ^= n >>> 13)) + ((3266489909 * (n >>> 16) & 65535) << 16) & 4294967295, (n ^= n >>> 16) >>> 0
    }

    function Xo(e) {
        var t = document.querySelectorAll('button.tocart');

        function n() {
            var n = !1;
            t.forEach((function(e) {
                var t, r;
                n = n || 'Added' === (null === (r = null === (t = null == e ? void 0 : e.attributes) || void 0 === t ? void 0 : t.getNamedItem('title')) || void 0 === r ? void 0 : r.value)
            })), n && e()
        }
        t.forEach((function(e) {
            new MutationObserver(n).observe(e, {
                attributes: !0
            })
        }))
    }

    function zo(e) {
        try {
            fetch('/attentivemobile/cart/get').then((function(e) {
                return e.json()
            })).then((function(t) {
                var n, r, i, a = t,
                    o = nc(),
                    c = String(Jo(JSON.stringify(t)));
                if (a.entity_id && (null === (n = o.get(a.entity_id)) || void 0 === n ? void 0 : n.cartHash) !== c) {
                    for (var u = ic(a.attentive_cart_items), s = null === (r = o.get(a.entity_id)) || void 0 === r ? void 0 : r.cart, d = [], l = [], f = function(n) {
                            var r = function(e) {
                                var t = {};
                                return t.productId = e.product_id, t.quantity = e.qty, t
                            }(n);
                            if (d.push(r), 'configurable' !== n.product_type) {
                                var i = ac(n, a.attentive_cart_items, a, u);
                                i.currency = t.quote_currency_code, i.cartCurrency = i.currency, l.push(i), (!s || (null == s ? void 0 : s.filter((function(e) {
                                    return tr(e, r)
                                })).length) < 1) && e(ha(i, {
                                    dataType: ft,
                                    source: Z
                                }))
                            }
                        }, v = 0, p = null !== (i = a.attentive_cart_items) && void 0 !== i ? i : []; v < p.length; v++) {
                        f(p[v])
                    }
                    var m = {};
                    m.items = l, m.products = m.items, m.uid = String(a.customer_id), m.cartTotal = a.grand_total, m.cartCoupon = a.coupon_code, m.email = a.customer_email, e(ha(m, {
                        dataType: lt,
                        source: Z
                    })), o.set(a.entity_id, {
                        cartHash: c,
                        cart: d
                    }), rc(o)
                }
            })).catch((function(e) {
                return jt(q, e)
            }))
        } catch (e) {
            jt(q, e)
        }
    }

    function Zo(e, t, n) {
        var r = new Map,
            i = document.querySelectorAll('div.swatch-attribute');

        function a(e) {
            try {
                e.forEach((function() {
                    var e, a;
                    i.forEach((function(e) {
                        var t = e.attributes.getNamedItem('data-attribute-code'),
                            n = e.attributes.getNamedItem('data-option-selected');
                        t && n && r.set(t.value, n.value)
                    }));
                    var o = !0;
                    if (r.forEach((function(e) {
                            o = o && null !== e
                        })), o) {
                        var c = null !== (a = null === (e = null == t ? void 0 : t.attentive_variants) || void 0 === e ? void 0 : e.filter((function(e) {
                            var t = !0;
                            return r.forEach((function(n, r) {
                                t = t && e[r] === n
                            })), t
                        }))) && void 0 !== a ? a : [];
                        if (!(c.length < 1)) {
                            var u = c[0];
                            n(u)
                        }
                    }
                }))
            } catch (e) {
                jt(q, e)
            }
        }
        i.forEach((function(e) {
            try {
                var t = e.attributes.getNamedItem('data-attribute-code');
                t && r.set(t.value, null), new MutationObserver(a).observe(e, {
                    attributes: !0
                })
            } catch (e) {
                jt(q, e)
            }
        }))
    }

    function Qo(e, t) {
        return n(this, 0, void 0, (function() {
            var n, i, a, o, c, u, s, d, l, f, v, p, m;
            return r(this, (function(r) {
                switch (r.label) {
                    case 0:
                        return r.trys.push([0, 3, , 4]), [4, fetch('/attentivemobile/store/get')];
                    case 1:
                        return [4, r.sent().json()];
                    case 2:
                        return n = r.sent(), i = document.getElementById('attnProductInfo'), (a = null === (p = null == i ? void 0 : i.attributes) || void 0 === p ? void 0 : p.getNamedItem('data-product-info')) ? (o = atob(a.value.trim()), 'configurable' !== (c = JSON.parse(o)).type_id ? ((d = {}).productId = c.entity_id, d.subProductId = c.entity_id, d.sku = d.productId, d.name = c.name, l = null == n ? void 0 : n.attentive_secure_base_media_url, f = null == c ? void 0 : c.small_image, l && f && (d.image = l + 'catalog/product' + f), t(ya(d, {
                            trigger: {
                                id: e[fe]
                            },
                            dataType: pt,
                            source: Z
                        })), [2]) : (u = null !== (m = null == c ? void 0 : c.attentive_variants) && void 0 !== m ? m : []).length < 1 ? [2] : (s = u[0], (d = {}).productId = c.entity_id, d.subProductId = s.entity_id, d.sku = d.productId, d.name = s.name, l = null == n ? void 0 : n.attentive_secure_base_media_url, f = null == s ? void 0 : s.small_image, l && f && (d.image = l + 'catalog/product' + f), t(ya(d, {
                            trigger: {
                                id: e[fe]
                            },
                            dataType: pt,
                            source: Z
                        })), Zo(n, c, (function(r) {
                            return i = r, a = n, (o = {}).productId = c.entity_id, o.subProductId = i.entity_id, o.sku = o.productId, o.image = a.attentive_secure_base_media_url + 'catalog/product' + i.small_image, o.name = i.name, void t(ya(o, {
                                trigger: {
                                    id: e[fe]
                                },
                                dataType: pt,
                                source: Z
                            }));
                            var i, a, o
                        })), [3, 4])) : [2];
                    case 3:
                        return v = r.sent(), jt(q, v), [3, 4];
                    case 4:
                        return [2]
                }
            }))
        }))
    }

    function ec(e, t) {
        return n(this, 0, void 0, (function() {
            return r(this, (function(n) {
                try {
                    ! function(e, t) {
                        fetch('/attentivemobile/order/get').then((function(e) {
                            return e.json()
                        })).then((function(n) {
                            return function(e, t, n) {
                                var r, i, a, o;
                                try {
                                    for (var c = [], u = ic(e.attentive_order_items), s = 0, d = null !== (i = null === (r = null == e ? void 0 : e.attentive_order_items) || void 0 === r ? void 0 : r.filter((function(e) {
                                            return 'configurable' !== e.product_type
                                        }))) && void 0 !== i ? i : []; s < d.length; s++) {
                                        var l = d[s],
                                            f = ac(l, e.attentive_order_items, e, u);
                                        f.currency = e.order_currency_code, f.cartCurrency = f.currency, f.orderId = e.entity_id, f.quantity = l.qty_ordered, f.phone = null === (a = null == e ? void 0 : e.attentive_order_billing_address) || void 0 === a ? void 0 : a.telephone, c.push(f)
                                    }
                                    var v = {};
                                    v.items = c, v.email = e.customer_email, v.phone = null === (o = null == e ? void 0 : e.attentive_order_billing_address) || void 0 === o ? void 0 : o.telephone, v.uid = String(e.customer_id), v.cartTotal = e.grand_total, v.cartCoupon = e.coupon_code, n(ya(v, {
                                        trigger: {
                                            id: t[fe]
                                        },
                                        dataType: mt,
                                        source: Z
                                    }));
                                    var p = nc();
                                    e.quote_id && p.delete(e.quote_id), rc(p)
                                } catch (e) {
                                    jt(q, e)
                                }
                            }(n, e, t)
                        })).catch((function(e) {
                            return jt(q, e)
                        }))
                    }(e, t)
                } catch (e) {
                    jt(Y, e)
                }
                return [2]
            }))
        }))
    }
    var tc = 'attn_magento_cart';

    function nc() {
        var e, t, n = null !== (e = sessionStorage.getItem(tc)) && void 0 !== e ? e : '{}';
        try {
            t = JSON.parse(n)
        } catch (e) {
            t = {}
        }
        return new Map(Object.entries(t))
    }

    function rc(e) {
        sessionStorage.setItem(tc, JSON.stringify(Object.fromEntries(e.entries())))
    }

    function ic(e) {
        var t, n;
        void 0 === e && (e = []);
        for (var r = new Map, i = 0, a = e; i < a.length; i++) {
            var o = a[i];
            if ('configurable' === (null == o ? void 0 : o.product_type) && (null == o ? void 0 : o.product_id))
                for (var c = 0, u = Object.entries(null !== (n = null === (t = null == o ? void 0 : o.attentive_product) || void 0 === t ? void 0 : t.attentive_configurable_product_links) && void 0 !== n ? n : []); c < u.length; c++) {
                    var s = u[c];
                    s[0];
                    var d = s[1];
                    r.set(d, o.product_id)
                }
        }
        return r
    }

    function ac(e, t, n, r) {
        var i, a;
        void 0 === t && (t = []);
        var o = {},
            c = e.product_id ? r.get(e.product_id) : void 0;
        if (c) {
            o.productId = c;
            var u = t.filter((function(t) {
                return t.product_id === c && t.sku === e.sku
            }));
            u.length > 0 && (o.quantity = u[0].qty, o.price = u[0].price)
        } else o.productId = e.product_id, o.quantity = e.qty;
        var s = null === (i = n.attentive_store) || void 0 === i ? void 0 : i.attentive_secure_base_media_url,
            d = null === (a = e.attentive_product) || void 0 === a ? void 0 : a.small_image;
        return s && d && (o.image = s + 'catalog/product' + d), o.subProductId = e.product_id, o.sku = o.productId, o.name = e.name, o.email = n.customer_email, o.uid = String(n.customer_id), o.cartTotal = n.grand_total, o.cartCoupon = n.coupon_code, o
    }

    function oc() {
        return Boolean(Boolean(window.ShopifyAnalytics) || Boolean(window.Shopify))
    }
    var cc, uc = 1e3;

    function sc(e) {
        return n(this, 0, void 0, (function() {
            var t, n;
            return r(this, (function(r) {
                switch (r.label) {
                    case 0:
                        return t = Date.now(), cc && t - cc < 1500 ? [2] : (e === gc && (cc = Date.now()), [4, fetch('/cart.json')]);
                    case 1:
                        if (!(n = r.sent()).ok) throw new Error(n.statusText);
                        return [4, n.json()];
                    case 2:
                        return [2, r.sent()]
                }
            }))
        }))
    }
    var dc = 'attn_cart',
        lc = 'attn_cart_items';

    function fc(e) {
        return sessionStorage.getItem(e)
    }

    function vc(e, t) {
        sessionStorage.setItem(e, t)
    }

    function pc(e) {
        return ''.concat(e.id, ':').concat(e.variant_id, ':').concat(e.quantity)
    }

    function mc(e, t) {
        var n = e.items.map(pc);
        vc(dc, t), vc(lc, JSON.stringify(n))
    }
    var gc = 2;

    function yc(e, t, n) {
        return void 0 === t && (t = 'USD'), void 0 === n && (n = !0), {
            category: e.product_type,
            image: e.image,
            name: e.product_title || e.title,
            productId: e.product_id,
            quantity: String(e.quantity),
            price: n ? po(e.price) : String(e.price),
            subProductId: e.variant_id,
            currency: t
        }
    }

    function _c(e, t) {
        return {
            products: e.items.map((function(n) {
                return yc(n, e.currency, t)
            })),
            cartId: e.token,
            cartTotal: t ? po(e.total_price) : String(e.total_price),
            cartCurrency: e.currency
        }
    }

    function hc(e, t) {
        return n(this, 0, void 0, (function() {
            var n, i, a, o, c, u, s, d, l, f, v;
            return r(this, (function(r) {
                switch (r.label) {
                    case 0:
                        return r.trys.push([0, 2, , 3]), [4, sc(t)];
                    case 1:
                        if (!(n = r.sent())) return [2];
                        if (0 === n.items.length && t === gc) return function(e) {
                            var t = mo();
                            t && Object.keys(t).length > 0 && e(ha(t, {
                                dataType: ft,
                                source: X
                            }))
                        }(e), [2];
                        if (i = function() {
                                var e;
                                return JSON.parse(null !== (e = fc(lc)) && void 0 !== e ? e : '[]')
                            }(), a = _c(n, !1), o = JSON.stringify(n.items), c = fc(dc), u = String(Jo(o)), s = c !== u, !c) return mc(n, u), [2];
                        if (i && s) {
                            for (mc(n, u), d = 0, l = n.items; d < l.length; d++) f = l[d], i.includes(pc(f)) || e(ha(yc(f, n.currency), {
                                dataType: ft,
                                source: X
                            }));
                            e(ha(a, {
                                dataType: lt,
                                source: X
                            }))
                        }
                        return [3, 3];
                    case 2:
                        return v = r.sent(), jt(j, v), [3, 3];
                    case 3:
                        return [2]
                }
            }))
        }))
    }

    function Ec(e, t) {
        return document.addEventListener('pointerup', (function(n) {
            var r = n.target,
                i = (e[Ie] || Tt).some((function(e) {
                    var t, i = null;
                    try {
                        t = document.querySelectorAll(e), i = function(e, t) {
                            var n = function(e) {
                                    return 'function' == typeof e.composedPath ? e.composedPath() : []
                                }(e),
                                r = Array.from(t);
                            return 0 === r.length ? null : r.find((function(e) {
                                return n.includes(e)
                            })) || null
                        }(n, t)
                    } catch (e) {}
                    var a = null == r ? void 0 : r.textContent;
                    if (a && a.length > 1e4) return !1;
                    var o = a ? a.toLowerCase().replace(/\n\t/g, '').trim() : '',
                        c = e.toLowerCase();
                    return !(!i && o !== c)
                }));
            i && setTimeout(hc, uc, t, gc)
        }), !0)
    }
    var Cc, Ic, wc = 12e4;

    function bc(e, t) {
        return n(this, 0, void 0, (function() {
            return r(this, (function(n) {
                switch (n.label) {
                    case 0:
                        return [4, ja((function() {
                            var e;
                            return Boolean(null === (e = window.ShopifyAnalytics) || void 0 === e ? void 0 : e.meta)
                        }), wc).catch((function() {}))];
                    case 1:
                        return n.sent(), 'product' === Xa('ShopifyAnalytics.meta.page.pageType')(window) ? (Cc && clearInterval(Cc), Cc = window.setInterval((function() {
                            var n, r = function() {
                                var e = document.querySelector('[name=id]');
                                if (e && 'value' in e) return e.value
                            }();
                            r && r !== Ic && (Ic = r, t(ya({}, {
                                trigger: (n = {
                                    id: e[fe]
                                }, n[De] = !0, n),
                                source: X,
                                dataType: pt
                            })))
                        }), 500), [2]) : [2]
                }
            }))
        }))
    }
    var Ac = 'attn_cart',
        Tc = 'attn_cart_items';

    function Sc(e) {
        return sessionStorage.getItem(e)
    }

    function Oc(e, t) {
        sessionStorage.setItem(e, t)
    }

    function Lc(e) {
        return {
            image: e.image,
            name: e.name,
            productId: String(e.product_id),
            quantity: String(e.quantity),
            price: e.price,
            subProductId: String(e.variation_id)
        }
    }

    function Nc(e) {
        return n(this, 0, void 0, (function() {
            var t, n, i, a, o, c, u, s, d, l, f, v;
            return r(this, (function(r) {
                if (!Boolean(Xa('woocommerce_params')(window))) return [2];
                try {
                    if (!(t = window.attn_cart)) return [2];
                    if (n = null === (f = window.attn_cart) || void 0 === f ? void 0 : f.products, i = JSON.stringify(n), a = Sc(Ac), o = String(Jo(i)), c = n ? function(e) {
                            return Object.keys(e).map((function(t) {
                                return ''.concat(e[t].product_id, ':').concat(e[t].variation_id, ':').concat(e[t].quantity)
                            }))
                        }(n) : null, o === a) return [2];
                    if (u = JSON.parse(null !== (v = Sc(Tc)) && void 0 !== v ? v : '[]'), Oc(Tc, JSON.stringify(c)), Oc(Ac, o), t && n) {
                        if (s = function(e) {
                                var t = e.products;
                                return {
                                    products: Object.keys(t).map((function(e) {
                                        return Lc(t[e])
                                    })),
                                    cartTotal: e.cartTotal
                                }
                            }(t), d = void 0, u.length !== Object.keys(n).length)
                            for (l in n) u.includes(''.concat(n[l].product_id, ':').concat(n[l].variation_id, ':').concat(n[l].quantity)) || (d = Lc(n[l]));
                        d && e(ha(d, {
                            dataType: ft,
                            source: z
                        })), e(ha(s, {
                            dataType: lt,
                            source: z
                        }))
                    }
                } catch (e) {
                    jt(G, e)
                }
                return [2]
            }))
        }))
    }

    function Pc(e) {
        return function(e) {
            return e[pe] === J
        }(e) || function(e) {
            return e[pe] === $
        }(e) || function(e) {
            return e[pe] === W
        }(e) || function(e) {
            return e[pe] === Q
        }(e)
    }

    function Rc(e, t, n) {
        for (var r = 0, i = e; r < i.length; r++) {
            var a = i[r];
            if (a.shouldParse(t)) {
                var o = a.parse(t);
                o && n(o)
            }
        }
    }
    var kc, Dc, Bc = ['view_item', 'enhanceEcom productView', 'Viewed Product', 'Product Details', 'Product Viewed', 'product detail view', 'Product Details Viewed', 'Product Detail Views', 'Product Details View', 'product detail', 'pdp view', 'Product Page', 'detail', 'detailView', 'dl_view_item', 'triggerProductDetail', 'product-detail-view', 'productDetail', 'productViewed', 'bva_view_item'],
        xc = ['add_to_cart', 'enhanceEcom addToCart', 'add', 'Added Product', 'Adding To A Shopping Cart', 'Add To Bag', 'add to wishlist', 'add to cart quickview', 'add to cart standard', 'Add To Cart', 'Added Product', 'Cart Item Added', 'Product Add To Cart', 'Ecommerce:Items Added to Cart', 'addToCart', 'dl_add_to_cart', 'product add to cart', 'bva_add_to_cart', 'productAdd', 'product_added'],
        Mc = ['purchase', 'enhanceEcom purchase', 'Completed Order', 'sale', 'transaction', 'checkout order completed', 'ordercomplete', 'onepagecheckout', 'ecommerce: purchase', 'ecommerce:purchase', 'order_completed', 'order_complete', 'purchase_complete', 'bva_purchase', 'dl_purchase'],
        Uc = {
            category: ['item_category'],
            image: ['imageUrl', 'imageURL', 'imageurl'],
            name: ['title', 'item_name', 'productName'],
            price: ['variantPrice', 'productPrice'],
            currency: ['variantCurrency', 'productCurrency', 'currencyCode'],
            quantity: ['orderQuantity'],
            productId: ['id', 'item_id', 'product_id'],
            subProductId: ['shopify_variant_id', 'variantSku', 'variantId', 'variant_id', 'subproduct_id'],
            cartCoupon: ['purchase.actionField.coupon'],
            cartTotal: ['purchase.actionField.subtotal', 'purchase.actionField.subtotalWithShipping'],
            cartCurrency: ['currency'],
            orderId: ['order_id', 'orderNumber', 'order_number', 'transaction_id', 'transactionId', 'purchase.actionField.id']
        },
        Fc = function(e, t) {
            return Go(e || []).concat(Go(t || []))
        };

    function Hc(e, t) {
        var n, r;
        return t ? e : ((n = {})[fe] = e.id, n[pe] = Q, n[ge] = Uc, n[me] = Q, n[Ae] = ['products', 'items'], n[Ce] = '/collect?', n[_e] = 'ea', n[he] = ((r = {})[pt] = Fc(Bc, e[he][pt]), r[ft] = Fc(xc, e[he][ft]), r[mt] = Fc(Mc, e[he][mt]), r), n[ye] = function(e) {
            var t, n, r, i, a, o = {};
            e.ev[Ee] && Object.assign(o, (t = {}, t[Ee] = e.ev[Ee], t));
            e.ev[pt] && Object.assign(o, (n = {}, n[pt] = e.ev[pt], n));
            e.ev[ft] && Object.assign(o, ((r = {})[ft] = e.ev[ft], r));
            e.ev[yt] && Object.assign(o, ((i = {})[yt] = e.ev[yt], i));
            e.ev[mt] && Object.assign(o, ((a = {})[mt] = e.ev[mt], a));
            return o
        }(e), n)
    }

    function Vc(e) {
        var t, n, r = ((t = {})[fe] = e.id, t[pe] = W, t[ge] = {}, t[me] = W, t[Ce] = '/collect?', t[_e] = ['pa', 'ea'], t[he] = ((n = {})[pt] = ['Viewed Product', 'Product Details', 'Product Viewed', 'product detail view', 'Product Details Viewed', 'Product Detail Views', 'Product Details View', 'product detail', 'pdp view', 'Product Page', 'view_item', 'detail'], n[ft] = ['add', 'Added Product', 'Adding To A Shopping Cart', 'Add To Bag', 'add to wishlist', 'add to cart quickview', 'add to cart standard', 'Add To Cart', 'Added Product', 'Cart Item Added', 'Product Add To Cart', 'Ecommerce:Items Added to Cart', 'addToCart', 'add_to_cart'], n[mt] = ['purchase', 'Completed Order', 'sale', 'transaction', 'checkout order completed', 'ordercomplete', 'onepagecheckout', 'ecommerce:purchase', 'Order Completed'], n), t[ye] = function(e) {
            var t, n, r, i, a, o = {};
            e.ev[Ee] && Object.assign(o, (t = {}, t[Ee] = e.ev[Ee], t));
            e.ev[pt] && Object.assign(o, (n = {}, n[pt] = e.ev[pt], n));
            e.ev[ft] && Object.assign(o, ((r = {})[ft] = e.ev[ft], r));
            e.ev[yt] && Object.assign(o, ((i = {})[yt] = e.ev[yt], i));
            e.ev[mt] && Object.assign(o, ((a = {})[mt] = e.ev[mt], a));
            return o
        }(e), t);
        return Hc(r)
    }
    var jc = ((kc = {})[W] = function(e) {
            return {
                type: W,
                parse: jo({
                    pluginConfig: e
                }),
                shouldParse: (t = e[Ce], function(e) {
                    return No(t, e.name)
                })
            };
            var t
        }, kc[$] = function(e) {
            var n, r, i = Ho(t(t({}, e), ((n = {})[pe] = J, n[me] = $, n[Ce] = '^/www.facebook.com/tr', n[_e] = 'ev', n[he] = ((r = {})[pt] = 'ViewContent', r[ft] = 'AddToCart', r[mt] = 'Purchase', r), n)));
            return {
                type: $,
                parse: i.parse,
                shouldParse: i.shouldParse
            }
        }, kc[J] = Ho, kc[Q] = function(e) {
            return {
                type: Q,
                parse: Ko({
                    pluginConfig: e
                }),
                shouldParse: (t = e[Ce], function(e) {
                    return No(t, e.name)
                })
            };
            var t
        }, kc),
        Gc = ((Dc = {})[X] = function(e, t) {
            return n(this, 0, void 0, (function() {
                return r(this, (function(n) {
                    return oc() ? ((null == e ? void 0 : e.eatc) || (hc(t, 1), function(e) {
                        var t = !1;
                        new PerformanceObserver((function(n) {
                            for (var r = 0, i = n.getEntries(); r < i.length; r++) {
                                var a = i[r];
                                if (t) return;
                                if (a.name.includes('/www.facebook.com/tr') && 'AddToCart' === (o = vo(decodeURIComponent(a.name))).ev && (t = !0, setTimeout((function() {
                                        return hc(e, gc)
                                    }), uc)), a.name.includes('/www.google-analytics.com/collect')) {
                                    var o, c = ['add', 'Added Product', 'Adding To A Shopping Cart', 'Add To Bag', 'add to wishlist', 'add to cart quickview', 'add to cart standard', 'Add To Cart', 'Added Product', 'Cart Item Added', 'Product Add To Cart', 'Ecommerce:Items Added to Cart', 'addToCart', 'add_to_cart'];
                                    ('string' == typeof(o = vo(decodeURIComponent(a.name))).ea && c.includes(o.ea) || 'string' == typeof o.pa && c.includes(o.pa)) && (t = !0, setTimeout((function() {
                                        return hc(e, gc)
                                    }), uc))
                                }
                            }
                        })).observe({
                            entryTypes: ['resource']
                        })
                    }(t), Ec(e, t)), Lo(e, t), e[De] && bc(e, t), Ro(e, t), [2]) : [2]
                }))
            }))
        }, Dc[K] = function(e, t) {
            var n, r = No(e[Ce], window.location.href),
                i = e[Ie].length > 0,
                a = function() {
                    return t(ya({}, {
                        trigger: {
                            id: e[fe]
                        },
                        source: K,
                        dataType: e.t
                    }))
                };
            r && (i ? (null === (n = e[Ie]) || void 0 === n ? void 0 : n.filter((function(e) {
                return document.querySelector(e)
            })).length) && setTimeout(a, e[be]) : setTimeout(a, e[be]))
        }, Dc.oe = function(e, t) {
            var n = e[Ne],
                r = document;
            document.addEventListener(e.de, (function(i) {
                var a;
                if (No(e[Ce], window.location.href)) {
                    var o = i.target;
                    n && (r = null !== (a = o.closest(n)) && void 0 !== a ? a : r), e[Ie].some((function(a) {
                        var c, u, s = null;
                        try {
                            u = r.querySelectorAll(a), s = function(e, t) {
                                var n = function(e) {
                                        return 'function' == typeof e.composedPath ? e.composedPath() : []
                                    }(e),
                                    r = Array.from(t);
                                return 0 === r.length ? null : r.find((function(e) {
                                    return n.includes(e)
                                })) || null
                            }(i, u)
                        } catch (e) {}
                        var d = null == o ? void 0 : o.textContent,
                            l = d ? d.toLowerCase().replace(/\n\t/g, '').trim() : '',
                            f = a.toLowerCase();
                        if (s || l === f) {
                            var v = {
                                    source: 'oe',
                                    trigger: {
                                        id: e[fe]
                                    },
                                    dataType: e.t
                                },
                                p = ya({}, v);
                            if (!n) return t(p), !0;
                            var m = i.target.closest(n);
                            if (m && (null === (c = null == p ? void 0 : p.meta) || void 0 === c ? void 0 : c.trigger)) return p.meta.trigger[Ne] = m, t(p), !0
                        }
                        return !1
                    }))
                }
            }), !0)
        }, Dc[z] = function(e, t) {
            return n(this, 0, void 0, (function() {
                var n, i, a, o, c, u;
                return r(this, (function(r) {
                    switch (r.label) {
                        case 0:
                            return Nc(t), n = '\\/checkout\\/order-received\\/|\\/order-confirmed\\/', [4, ja((function() {
                                return Boolean(window.attn_product || window.attn_order)
                            }), 12e4).catch((function() {}))];
                        case 1:
                            return r.sent(), i = No(n, window.location.href) && Boolean(Xa('attn_order')(window)), a = Boolean(Xa('attn_product')(window)), (a || i) && (o = a ? pt : mt, c = Eo(), u = function(n) {
                                return t(ya(n, {
                                    trigger: {
                                        id: e[fe]
                                    },
                                    source: z,
                                    dataType: o
                                }))
                            }, c && u(c)), [2]
                    }
                }))
            }))
        }, Dc[Z] = function(e, t) {
            return n(this, 0, void 0, (function() {
                return r(this, (function(i) {
                    return document.getElementById('attentiveMagentoPage') ? (document.getElementById('attnProductInfo') && Qo(e, t), document.getElementById('attnOrderInfo') ? ec(e, t) : function(e, t) {
                        n(this, 0, void 0, (function() {
                            return r(this, (function(e) {
                                try {
                                    Xo((function() {
                                        zo(t)
                                    })), zo(t)
                                } catch (e) {
                                    jt(q, e)
                                }
                                return [2]
                            }))
                        }))
                    }(0, t), [2]) : [2]
                }))
            }))
        }, Dc);

    function qc(e, t, n) {
        var r = [],
            i = e[se] || [],
            a = /iPad|iPhone|iPod/.test(navigator.userAgent);
        i.forEach((function(e) {
                var i = e.pt;
                if (a && i === $) {
                    var o = Vc(e);
                    r.push(jc[o.pt](o))
                } else if (i === W) {
                    var c = Hc(e, null == n ? void 0 : n.ua);
                    r.push(jc[c.pt](c))
                } else i in jc && Pc(e) ? r.push(jc[i](e)) : i in Gc && Gc[i](e, t)
            })),
            function(e, t) {
                if (0 !== e.length) {
                    var n = 0;
                    if (!performance.getEntries || !performance.setResourceTimingBufferSize) throw new Error(U);
                    performance.setResourceTimingBufferSize(600);
                    try {
                        'PerformanceObserver' in window ? (r(), new PerformanceObserver((function(n) {
                            for (var r = 0, i = n.getEntries(); r < i.length; r++) {
                                var a = i[r];
                                Rc(e, a, t)
                            }
                        })).observe({
                            entryTypes: ['resource']
                        })) : window.setInterval((function() {
                            r()
                        }), 250)
                    } catch (e) {
                        jt(V, e)
                    }
                }

                function r() {
                    for (var r = 0, i = window.performance.getEntries(); r < i.length; r++) {
                        var a = i[r];
                        a.startTime > n && Rc(e, a, t), n = a.startTime
                    }
                }
            }(r, t)
    }

    function Yc(e, t) {
        (e[se] || []).forEach((function(e) {
            var i = e.pt;
            i === K && Gc[K](e, t), i === X && function(e, t) {
                n(this, 0, void 0, (function() {
                    return r(this, (function(n) {
                        return Lo(e, t), Ro(e, t), [2]
                    }))
                }))
            }(e, t), i === z && Gc[z](e, t), i === Z && Gc[Z](e, t)
        }))
    }

    function $c(e, n) {
        var r, i, a = (void 0 === n ? {} : n).epp,
            o = void 0 !== a && a,
            c = [];
        if (function(e) {
                var t;
                return Boolean((null === (t = null == e ? void 0 : e.meta) || void 0 === t ? void 0 : t.dataType) && [vt, mt, ft, pt, wt, lt, bt, At].includes(e.meta.dataType))
            }(e)) {
            var u = e.data;
            if (u && Array.isArray(null == u ? void 0 : u.items) ? u.items.forEach((function(n) {
                    var r;
                    delete(r = 'object' == typeof n ? t(t({}, e.data), n) : t({
                        productId: n
                    }, e.data)).items, c.push({
                        type: e.type,
                        data: r,
                        meta: e.meta
                    })
                })) : e && e.type && c.push(e), (null === (r = e.meta) || void 0 === r ? void 0 : r.dataType) === mt) {
                var s = function(e, t) {
                    for (var n = 0, r = 0, i = e; r < i.length; r++) {
                        var a = i[r].data,
                            o = Wc(a.cartTotal, t);
                        if (null !== o) return o;
                        var c = Number(Kc(a.price, t)),
                            u = Number(gn(a.quantity || '1') || '1');
                        isNaN(u) || isNaN(c) ? isNaN(c) || (n += c) : n += c * u
                    }
                    return String(n)
                }(c, o);
                c.forEach((function(e) {
                    return e.data.cartTotal = s
                }));
                var d = c.map((function(e) {
                        return e.data
                    })),
                    l = null === (i = d.find((function(e) {
                        return void 0 !== e.orderId
                    }))) || void 0 === i ? void 0 : i.orderId;
                c.push({
                    type: e.type,
                    data: {
                        uid: u.uid,
                        phone: u.phone,
                        email: u.email,
                        orderId: l,
                        products: d
                    },
                    meta: t(t({}, e.meta), {
                        dataType: _t
                    })
                })
            }
        }
        return c
    }

    function Wc(e, t) {
        if (!t) return e && !isNaN(Number(e)) ? e : null;
        var n = bn(e || '', {
            epp: !0,
            kind: 'auto'
        });
        return '' === n || isNaN(Number(n)) ? null : String(n)
    }

    function Kc(e, t) {
        return t ? bn(e || '0', {
            epp: !0,
            kind: 'auto'
        }) : mn(e || '0')
    }
    var Jc = 'b',
        Xc = 'a',
        zc = 'e',
        Zc = 'u',
        Qc = 't';

    function eu(e) {
        return n(this, 0, void 0, (function() {
            var t;
            return r(this, (function(n) {
                return t = [], [2, new Promise((function(n) {
                    var r = !1,
                        i = function(e) {
                            if (!r) return r = !0, n(function(e) {
                                switch (e) {
                                    case zc:
                                        return 'error';
                                    case Jc:
                                        return 'browser';
                                    case Xc:
                                        return 'none';
                                    case Zc:
                                    case Qc:
                                        return 'unknown'
                                }
                            }(e))
                        };
                    try {
                        var a = new XMLHttpRequest;
                        a.timeout = 1e3;
                        var o = performance.now() + a.timeout;
                        a.onreadystatechange = function() {
                            if (t.push(a.readyState), 4 === a.readyState) {
                                if (200 === a.status) return i(Xc);
                                if (0 === a.status || a.responseURL !== e) return performance.now() >= o ? i(Qc) : i(Jc);
                                i(Zc)
                            }
                        }, a.ontimeout = function() {
                            i(Qc)
                        }, a.open('HEAD', e, !0), a.send(null)
                    } catch (e) {
                        i(zc)
                    }
                }))]
            }))
        }))
    }
    var tu, nu = '_attn_bopd_',
        ru = null;

    function iu() {
        if (null != tu) return Promise.resolve(tu);
        var e = O(nu);
        return void 0 !== e ? (tu = e, Promise.resolve(e)) : ru || new Promise((function(e) {
            var t = setTimeout((function() {
                    e('unknown')
                }), 1e3),
                n = setInterval((function() {
                    null != tu && (clearTimeout(t), clearInterval(n), e(tu))
                }), 50)
        }))
    }

    function au(e, t) {
        var n;
        void 0 === t && (t = 'every');
        var r = ((n = {})[Te] = function(e) {
            if (e.type === Te) {
                var t = document.querySelector(e[Te]);
                return e[Oe] ? Boolean(null == t ? void 0 : t.getAttribute(e[Oe] || '')) : Boolean(t)
            }
        }, n[Se] = function(e) {
            if (e.type === Se) return Boolean(Xa(e[Se])(window))
        }, n[Ce] = function(e) {
            if (e.type === Ce) return No(e[Ce], window.location.href)
        }, n[Re] = function(e) {
            if (e.type === Re) return Boolean(new URLSearchParams(window.location.search).get(e[Re]))
        }, n);
        if (!Array.isArray(e)) return !0;
        return e[t]((function(e) {
            return r[e.type] && r[e.type](e)
        }))
    }
    var ou = 'attn_oid',
        cu = new Map;

    function uu(e) {
        var t;
        return (null === (t = e.meta) || void 0 === t ? void 0 : t.dataType) !== At && (!! function(e) {
            return function(e) {
                var t;
                try {
                    if ((null === (t = e.meta) || void 0 === t ? void 0 : t.dataType) === mt && e.data.orderId) {
                        var n = localStorage.getItem(ou);
                        return String(e.data.orderId) === n
                    }
                } catch (e) {
                    return jt(H, e), !1
                }
            }(e) || function(e) {
                var t = 2e3,
                    n = du(e);
                if (!n) return !1;
                var r = cu.get(n);
                if (!r) return !1;
                var i = Date.now() - r.lastSeen < t;
                if (n === pt) return i && function(e, t) {
                    var n = su(t),
                        r = su(e);
                    if (n.size !== r.size) return !1;
                    for (var i = Array.from(r.entries()), a = 0; a < i.length; a++) {
                        var o = i[a],
                            c = o[0];
                        if (o[1] !== n.get(c)) return !1
                    }
                    return !0
                }(e.data, r.event.data);
                return i
            }(e)
        }(e) || (function(e) {
            var t;
            if (!e.data) return;
            var n = du(e);
            n && cu.set(n, {
                lastSeen: Date.now(),
                event: e
            });
            if ((null === (t = e.meta) || void 0 === t ? void 0 : t.dataType) === mt && e.data.orderId) try {
                localStorage.setItem(ou, String(e.data.orderId))
            } catch (e) {
                jt(F, e)
            }
        }(e), !1))
    }

    function su(e) {
        var t = new Map;

        function n(e) {
            var n, r, i, a = null !== (r = null !== (n = e.productId) && void 0 !== n ? n : e.sku) && void 0 !== r ? r : null;
            a && t.set(a, null !== (i = e.subProductId) && void 0 !== i ? i : null)
        }
        return n(e), e.items && Array.isArray(e.items) && e.items.forEach((function(e) {
            'string' != typeof e ? n(e) : t.set(e, null)
        })), t
    }

    function du(e) {
        var t;
        return null === (t = e.meta) || void 0 === t ? void 0 : t.dataType
    }
    var lu = navigator.userAgent.includes('Safari') && !navigator.userAgent.includes('Chrome');

    function fu(e) {
        var t = 'onpagehide' in window && !lu ? 'pagehide' : 'beforeunload';
        window.addEventListener(t, e)
    }
    var vu = function() {
        var e, t, i, a = !0,
            o = ((e = {})[at] = function(e, o, c) {
                var u, s, d, l = c.dispatch;
                (t = o.data.clientConfiguration, i = t.ap, window.edgetag || Ua(t)) && ((null === (u = t.gen) || void 0 === u ? void 0 : u.dpd) || function(e) {
                    n(this, 0, void 0, (function() {
                        var t, n;
                        return r(this, (function(r) {
                            switch (r.label) {
                                case 0:
                                    return void 0 !== tu && 'unknown' !== tu ? [2] : void 0 !== (t = O(nu)) && 'unknown' !== t ? (tu = t, [2]) : ru ? [2] : [4, ru = eu(e)];
                                case 1:
                                    return n = r.sent(), tu = n, N(nu, n), ru = null, [2]
                            }
                        }))
                    }))
                }('/cdn.attn.tv/'.concat(t.company, '/dtag.js')));
                t[$e] && (a = Boolean(null === (s = e[We]) || void 0 === s ? void 0 : s.val)), (null === (d = t.cc) || void 0 === d ? void 0 : d.dap) || function(e) {
                    var t = window.location,
                        n = t.href,
                        r = t.pathname;
                    setInterval((function() {
                        var t = {
                            href: n !== window.location.href,
                            pathname: r !== window.location.pathname
                        };
                        (t.href || t.pathname) && (n = window.location.href, r = window.location.pathname, e(ga(t)))
                    }), 500)
                }(l), i && qc(i, l, t), a && l(_a({}, {
                    dataType: vt,
                    source: 'a'
                }))
            }, e.uc = function(e, t, n) {
                var r, o = n.dispatch;
                i && Yc(i, o), (null === (r = t.data) || void 0 === r ? void 0 : r.pathname) && a && o(_a({}, {
                    dataType: vt,
                    source: 'a'
                }))
            }, e[ut] = function(e, t) {
                a = !!t.data.on
            }, e.cd = function(e, n, r) {
                var o, c, u = r.dispatch;
                if (Fa(n)) u(_a(n.data, n.meta));
                else if (i && a) {
                    (null === (o = n.meta) || void 0 === o ? void 0 : o.dataType) === ft && oc() && !t.dase && hc(u, gc);
                    var s = null === (c = null == n ? void 0 : n.meta) || void 0 === c ? void 0 : c.trigger,
                        d = (i[se] || []).find((function(e) {
                            return e[fe] === (null == s ? void 0 : s.id)
                        })),
                        l = function(e) {
                            var t = function(e, t) {
                                var n, r, i = null;
                                if (Pc(e)) {
                                    if (Pc(e)) {
                                        var a = e[ye][Ee],
                                            o = e[ye],
                                            c = ((n = {})[pt] = o[pt] || a, n[ft] = o[ft] || a, n[mt] = o[mt] || a, n),
                                            u = null === (r = null == t ? void 0 : t.meta) || void 0 === r ? void 0 : r.dataType;
                                        i = u ? c[u] : null
                                    }
                                } else i = e.pl || {};
                                return i
                            }(e, n);
                            if (t) {
                                var r = function() {
                                        if (i && t) {
                                            var e = So(i, n, t);
                                            u(_a(e, n.meta))
                                        }
                                    },
                                    a = e.wf;
                                if (function(e) {
                                        return null != e && 'object' == typeof e
                                    }(a)) {
                                    var o = null == a ? void 0 : a[be],
                                        c = null == a ? void 0 : a[Pe],
                                        s = c && ja((function() {
                                            return au(c)
                                        }), o);
                                    s && (fu(s.cancel), s.then(r).catch((function(e) {
                                        var t = e.reason;
                                        t !== Ha && t !== Va || r()
                                    })))
                                } else r()
                            } else u(ha(n.data, n.meta))
                        };
                    if (d)
                        if (au(d[Pe] || [], d.cndt)) l(d);
                        else if (d.asn) {
                        var f = d[Pe],
                            v = f && ja((function() {
                                return au(f)
                            }), 2e4);
                        v && (fu(v.cancel), v.then((function() {
                            return l(d)
                        })).catch((function(e) {
                            e.reason
                        })))
                    }
                }
            }, e[st] = function(e, n, r) {
                var i, o = r.dispatch;
                if (Fa(n) || a) {
                    if (uu(n) && !t.disdedupe) return;
                    if (!0 === t.sactcu && Fa(n) && (null === (i = n.meta) || void 0 === i ? void 0 : i.dataType) === ft && sc(gc).then((function(e) {
                            if (e) {
                                var t = _c(e, !1);
                                t && o(ha(t, {
                                    dataType: lt,
                                    source: 'a'
                                }))
                            }
                        })), function(e) {
                            var t;
                            return (null === (t = null == e ? void 0 : e.meta) || void 0 === t ? void 0 : t.dataType) === lt
                        }(n)) o(ha(n.data, n.meta));
                    else ! function(e, t) {
                        if (e.length > 0)
                            for (; e.length;) {
                                var n = e.shift();
                                n && n.meta && t(n.data, n.meta)
                            }
                    }($c(n, {
                        epp: !0 === t[nt]
                    }), (function(e, t) {
                        return o(ha(e, t))
                    }))
                }
            }, e);
        return Tn(o)
    };
    const pu = (e, t) => {
            const n = (e => {
                    const t = e.data.items || e.data.products;
                    return Array.isArray(t) ? t : void 0 !== e.data.sku || void 0 !== e.data.subProductId || void 0 !== e.data.productId ? [{ ...e.data
                    }] : []
                })(t),
                r = (e => e.map((e => 'string' == typeof e ? e : e.sku || e.subProductId || e.productId)))(n),
                i = (e => e.map((e => 'string' == typeof e ? {
                    id: e,
                    quantity: 1
                } : {
                    id: e.sku || e.subProductId || e.productId,
                    quantity: e.quantity || 1,
                    ...e
                })))(n),
                a = ((e, t) => {
                    const n = parseFloat(t || '0');
                    return !n || isNaN(n) ? e.reduce(((e, t) => {
                        if ('string' == typeof t) return e;
                        const n = parseFloat(t.price || '0'),
                            r = isNaN(n) ? 0 : n,
                            i = parseFloat(t.quantity || '1');
                        return e + r * (isNaN(i) ? 1 : i)
                    }), 0) : n
                })(n, t.data.cartTotal),
                o = t.data.currency || t.data.cartCurrency || n[0] ? .currency || n[0] ? .cartCurrency;
            switch (e) {
                case 'PageView':
                    return {};
                case 'ViewContent':
                case 'AddToCart':
                    return {
                        content_ids: r,
                        content_type: 'product',
                        contents: i,
                        currency: o,
                        value: a
                    };
                case 'Purchase':
                    return {
                        content_ids: r,
                        content_type: 'product',
                        contents: i,
                        currency: o,
                        value: a,
                        num_items: n.length
                    };
                default:
                    return
            }
        },
        mu = {
            [vt]: 'PageView',
            [pt]: 'ViewContent',
            [ft]: 'AddToCart',
            [_t]: 'Purchase',
            i: void 0,
            [wt]: void 0,
            [lt]: void 0,
            [mt]: void 0,
            [bt]: void 0,
            [At]: void 0
        },
        gu = e => {
            (() => {
                const e = function(...t) {
                    e.callMethod ? e.callMethod.apply(null, t) : e.queue.push(t)
                };
                e.push = e, e.queue = [], e.loaded = !1, e.version = '2.0', window.fbq = e, window._fbq = e
            })(), (() => {
                const e = document.createElement('script');
                e.async = !0, e.src = '/connect.facebook.net/en_US/fbevents.js', document.head.appendChild(e)
            })(), window.fbq ? .('init', e)
        };

    function yu(e, t) {
        if ('Purchase' !== e) return;
        if (null == t) return;
        const n = parseFloat(String(t));
        return isNaN(n) ? void 0 : String(n)
    }

    function _u(e) {
        return 'string' == typeof e ? e.length > 0 ? e : void 0 : 'number' == typeof e ? String(e) : void 0
    }

    function hu(e) {
        if (!e) return;
        const t = e.content_ids;
        return Array.isArray(t) ? _u(t[0]) : _u(t)
    }

    function Eu(e) {
        if (!e) return;
        const t = e.contents;
        if (!Array.isArray(t) || 0 === t.length) return;
        const n = t[0];
        return _u(n ? .id)
    }

    function Cu(e) {
        if (!e) return;
        const t = hu(e);
        if (t) return t;
        const n = Eu(e);
        if (n) return n;
        const r = e.ar_product_id;
        return 'string' == typeof r ? r : void 0
    }

    function Iu(e) {
        const t = hu(e),
            n = Eu(e);
        if (t && n) return n !== t ? n : void 0
    }

    function wu(e) {
        if (!e) return;
        const t = e.order_id;
        if ('string' == typeof t) return t;
        const n = e.ar_order_id;
        return 'string' == typeof n ? n : void 0
    }

    function bu(e) {
        const {
            shopifyData: t
        } = e, n = t ? function(e) {
            const t = e.contents;
            if (!Array.isArray(t) || 0 === t.length) return;
            const n = t[0];
            return _u(n ? .id)
        }(t) ? ? Cu(e.customData) : Cu(e.customData), r = t ? function(e) {
            const t = e.contents;
            if (Array.isArray(t) && t.length > 0) {
                const e = t[0],
                    n = _u(e ? .sku);
                if (n) return n
            }
            const n = e.product_variant_ids;
            if (Array.isArray(n)) return _u(n[0])
        }(t) ? ? Iu(e.customData) : Iu(e.customData);
        return {
            pixelEventType: e.eventName,
            productId: n,
            variantId: r,
            orderId: wu(e.customData),
            orderValue: yu(e.eventName, e.customData ? .value)
        }
    }

    function Au(e) {
        return 'object' == typeof e && null !== e && !Array.isArray(e)
    }

    function Tu(e) {
        const t = window,
            n = t => {
                const n = function(e) {
                    const [t, ...n] = e;
                    if ('string' != typeof t) return null;
                    switch (t) {
                        case 'track':
                        case 'trackCustom':
                            {
                                const [e, t] = n;
                                return 'string' != typeof e ? null : {
                                    eventName: e,
                                    customData: Au(t) ? t : void 0
                                }
                            }
                        case 'trackSingle':
                        case 'trackSingleCustom':
                            {
                                const [, e, t] = n;
                                return 'string' != typeof e ? null : {
                                    eventName: e,
                                    customData: Au(t) ? t : void 0
                                }
                            }
                        case 'trackShopify':
                        case 'trackShopifyCustom':
                            {
                                const [, e, t, , r] = n;
                                return 'string' != typeof e ? null : {
                                    eventName: e,
                                    customData: Au(t) ? t : void 0,
                                    shopifyData: Au(r) ? r : void 0
                                }
                            }
                        default:
                            return null
                    }
                }(t);
                if (!n) return;
                const r = bu(n);
                e(_a(r, {
                    source: 'mpfs',
                    dataType: At
                }))
            },
            r = e => {
                return 'function' != typeof e ? e : ((e => {
                    const t = e.queue;
                    if (Array.isArray(t))
                        for (const e of t) Array.isArray(e) && n(e)
                })(e), t = n, new Proxy(e, {
                    apply(e, n, r) {
                        try {
                            t(r)
                        } catch {}
                        return Reflect.apply(e, n, r)
                    },
                    get: (e, t, n) => 'toString' === t ? e.toString.bind(e) : Reflect.get(e, t, n)
                }));
                var t
            },
            i = t.fbq;
        let a = r(i);
        return Object.defineProperty(t, 'fbq', {
            configurable: !0,
            get: () => a,
            set(e) {
                a = r(e), t._fbq = a
            }
        }), t._fbq = a, () => {
            try {
                delete t.fbq
            } catch {}
            t.fbq = i, t._fbq = i
        }
    }
    const Su = ['gift-card', 'giftcard', 'gift_card', 'search', 'agentEmail'],
        Ou = ['button'],
        Lu = (e, t) => {
            (e.phone || e.email) && (e.email && e.source === ue && function(e, t) {
                const n = t + ':0';
                try {
                    N('attntv_mstore_' + e, n, {
                        secure: window.location.protocol.includes('https')
                    })
                } catch (e) {
                    jt(F, e)
                }
            }('email', e.email), t(ha(e, {
                dataType: wt,
                source: e.source || 'UNKNOWN_EVENT_SOURCE'
            })))
        };

    function Nu(e, t) {
        return Object.values(e.attributes).some((e => t.some((t => e.value.toLowerCase().includes(t.toLowerCase())))))
    }
    let Pu;

    function Ru(e, t, n) {
        const r = `tag:scraper:${e}:start`,
            i = `tag:scraper:${e}:end`,
            a = `tag:scraper:${e}:duration`;
        let o, c, u = !1;
        try {
            performance.mark(r), u = !0
        } catch {}
        try {
            o = n()
        } finally {
            if (u) try {
                performance.mark(i);
                c = performance.measure(a, r, i).duration
            } catch {} finally {
                ! function(e, t, n) {
                    try {
                        performance.clearMarks(e)
                    } catch {}
                    try {
                        performance.clearMarks(t)
                    } catch {}
                    try {
                        performance.clearMeasures(n)
                    } catch {}
                }(r, i, a)
            }
        }
        return void 0 !== c && void 0 !== o && function() {
            if (void 0 !== Pu) return Pu;
            const e = O('__attentive_id');
            if (!e) return !1;
            let t = 0;
            for (let n = 0; n < e.length; n += 1) t = 31 * t + e.charCodeAt(n) | 0;
            return Pu = Math.abs(t) % 100 == 0, Pu
        }() && function(e, t) {
            if ('function' != typeof fetch) return;
            const n = `${B}/log`,
                r = JSON.stringify({
                    logLevel: 'info',
                    source: 'tag-identity-scraper',
                    message: 'scraper_perf',
                    tag_log_key: 'scraper_perf',
                    ...t ? {
                        attnDomain: t
                    } : {},
                    locationHref: 'undefined' != typeof window ? window.location ? .href : void 0,
                    ...e
                });
            fetch(n, {
                method: 'POST',
                body: r,
                keepalive: !0,
                mode: 'no-cors'
            }).catch((() => {}))
        }({
            tag_scraper_path: e,
            tag_scraper_duration_ms: c,
            tag_scraper_scanned_inputs: o.scannedInputs,
            tag_scraper_collected_phone: Boolean(o.phone),
            tag_scraper_collected_email: Boolean(o.email)
        }, t), o
    }
    const ku = ['input', ':not([type=password])', ':not([type=submit])', ':not([type=hidden])', ':not([type=checkbox])', ':not([type=radio])', ':not([type=range])', ':not([type=color])', ':not([type=file])', ':not([type=date])', ':not([type=number])', ':not([autocomplete^="cc-"])'].join('');

    function Du(e) {
        const t = {
                scannedInputs: 0
            },
            n = e.querySelectorAll(ku);
        for (const e of n)
            if ((0 !== e.offsetWidth || 0 !== e.offsetHeight) && e.value && !(e.value.length < 5) && !Nu(e, Su) && (t.scannedInputs += 1, !t.phone && fn(e.value.replace(/^\+?1/, ''), !0) ? t.phone = e.value : !t.email && vn(e.value) && (t.email = e.value), t.phone && t.email)) break;
        return t
    }

    function Bu(e, t, n) {
        const r = e.ido ? .idos;
        if ('off' === r ? .type) return () => {};
        const i = ((e, t, n) => t => {
                const r = t instanceof FocusEvent,
                    i = t.target instanceof HTMLInputElement,
                    a = i && t.target.matches('input:is([type=password], [type=submit], [autocomplete^="cc-"], [type=hidden])'),
                    o = i && Nu(t.target, Su);
                if (!r || !i || a || o) return;
                const c = t.target,
                    u = Ru('focusout', n, (() => ({
                        phone: fn(c.value.replace(/^1/, ''), !0) || void 0,
                        email: vn(c.value) || void 0,
                        scannedInputs: 1
                    })));
                Lu({
                    phone: u.phone,
                    email: u.email,
                    source: ue
                }, e)
            })(t, 0, n),
            a = ((e, t) => n => {
                const r = n instanceof KeyboardEvent,
                    i = n.target instanceof HTMLElement,
                    a = r && 'enter' === n.key.toLowerCase();
                if (!r || !i || !a) return;
                if (!n.target.matches('input') && null === n.target.querySelector('input')) return;
                const o = n.target.closest('form');
                if (!o) return;
                const c = Ru('keydown_inputscan', t, (() => Du(o)));
                Lu({
                    phone: c.phone,
                    email: c.email,
                    source: 'ENTER_KEY_SCRAPER_EVENT_SOURCE'
                }, e)
            })(t, n),
            o = ((e, t) => n => {
                const r = n.target,
                    i = n instanceof MouseEvent,
                    a = r instanceof HTMLElement,
                    o = a && Ou.some((e => r.matches(e)));
                if (!i || !a || !o) return;
                const c = Ru('mousedown_inputscan', t, (() => Du(document.body)));
                Lu({
                    phone: c.phone,
                    email: c.email,
                    source: 'BUTTON_CLICK_SCRAPER_EVENT_SOURCE'
                }, e)
            })(t, n);
        return document.addEventListener('focusout', i), document.addEventListener('keydown', a), document.addEventListener('mousedown', o), () => {
            document.removeEventListener('focusout', i), document.removeEventListener('keydown', a), document.removeEventListener('mousedown', o)
        }
    }
    let xu = () => {},
        Mu = () => {};
    const Uu = () => {
        let e, t, n = !1;
        return Tn({
            [at]: (r, i, {
                dispatch: a
            }) => {
                e = i.data.clientConfiguration, n = e[Je] ? .[Ot] ? ? !1, t = e[Je] ? .[Lt] ? ? void 0, xu();
                const o = 'string' == typeof r[Be] ? r[Be] : void 0;
                xu = Bu(e, a, o), ((e, t) => {
                    const n = O('__attentive_id'),
                        r = e ? .[je] ? .val;
                    if (n && Nn(n) && r && Nn(r) && r === n) return N('__attentive_id', n, {
                        expires: 21900
                    }), r;
                    if (window.attn_mobile_app && n && Nn(n)) return t(pa({
                        id: n,
                        maxAge: 21900
                    })), n;
                    const i = Ln();
                    N('__attentive_id', i, {
                        expires: 21900
                    }), t(pa({
                        id: i,
                        maxAge: 21900
                    }))
                })(r, a), n ? (((e, t) => {
                    const n = O('_fbc'),
                        r = O('_fbp');
                    if (e[Ge] && e[qe] && n === e[Ge] && r === e[qe]) return;
                    t(ma({
                        [Ye]: !0,
                        [Ge]: n,
                        [qe]: r
                    }))
                })(r, a), t && a(Ea({
                    pixelId: t
                }))) : a(ma({
                    [Ge]: void 0,
                    [qe]: void 0,
                    [Ye]: void 0
                }));
                const c = !0 === e[Je] ? .emf,
                    u = e[Je] ? .emfp ? ? 0;
                if (c && u > 0) {
                    let e = null;
                    if (On) try {
                        e = localStorage.getItem('attn_meta_pixel_fired_sample'), null === e && (e = (Math.random() < u / 100).toString(), localStorage.setItem('attn_meta_pixel_fired_sample', e))
                    } catch {
                        e = null
                    }
                    null === e && (e = (Math.random() < u / 100).toString()), 'true' === e && (Mu(), Mu = Tu(a))
                }
            },
            [dt]: (e, r) => {
                if (n) {
                    const n = (e => {
                        if (!e.meta) return;
                        const t = Ln();
                        return e.meta.metaEventId = t, t
                    })(r);
                    n && e[Ye] && t && ((e, t) => {
                        if (!e.meta) return;
                        const n = mu[e.meta.dataType];
                        if (!n) return;
                        const r = pu(n, e);
                        r && 'function' == typeof window.fbq && window.fbq('track', n, r, {
                            eventID: t
                        })
                    })(r, n)
                }
            },
            imp: (e, t) => {
                n && e[Ye] && t.data.pixelId && gu(t.data.pixelId)
            }
        })
    };
    var Fu = function() {
        var e;
        return Tn(((e = {})[at] = function(e, t, n) {
            n.dispatch;
            var r = O('__attentive_session_id');
            N('__attentive_session_id', r ? String(r) : r = Ln(), {
                expires: 1 / 48
            }), e && it in e && (e[it] = r)
        }, e))
    };
    const Hu = '_svDataLayer';
    var Vu, ju = new Set(['michaelkors', 'ariat', 'ballarddesigns', 'coldwatercreek', 'dxl', 'garnethill', 'softsurroundings']);

    function Gu(e, t, i) {
        return n(this, 0, void 0, (function() {
            var n, a;
            return r(this, (function(r) {
                switch (r.label) {
                    case 0:
                        return (n = Yu(e, t, i)).sourceType = 'sst', [4, iu()];
                    case 1:
                        return a = r.sent(), n.adblockerStatus = a || 'unknown', [2, n]
                }
            }))
        }))
    }

    function qu(e) {
        var t, n, r;
        if (r = e, !ju.has(r)) return null;
        var i = window[Hu],
            a = null !== (n = null === (t = null == i ? void 0 : i.trackIdentityDataLayer) || void 0 === t ? void 0 : t.data) && void 0 !== n ? n : i;
        if (!a || 'object' != typeof a) return null;
        var o = 'string' == typeof a.hmid ? a.hmid : null,
            c = null != a.confidence_score ? Number(a.confidence_score) : null,
            u = 'string' == typeof a.email_sha256_hashed && a.email_sha256_hashed || 'string' == typeof a.email_sha256 && a.email_sha256 || null,
            s = null != u;
        return o || null != c || s ? {
            hmid: o,
            confidenceScore: c,
            hasEmail: s,
            hashedEmail: u
        } : null
    }

    function Yu(e, n, r) {
        var i, a = !0 === r[nt],
            o = function(e, t) {
                return zu(e, t, a)
            },
            c = function(e, t) {
                var n, r, i, a, o = k + '_' + x;
                return {
                    visitorId: null !== (r = Xu(je, null === (n = e[je]) || void 0 === n ? void 0 : n.val)) && void 0 !== r ? r : '',
                    version: o,
                    attentiveDomain: null !== (i = Xu(Be, e[Be])) && void 0 !== i ? i : '',
                    sourceType: 'ct',
                    locationHref: (null == t ? void 0 : t[Ke]) ? (a = window.location.href, a.split('?')[0]) : window.location.href,
                    referrer: document.referrer,
                    sessionId: e[it],
                    configVersion: null == t ? void 0 : t[Me]
                }
            }(e, r),
            u = function(e) {
                switch (e) {
                    case _t:
                        return 'Purchase';
                    case ft:
                        return 'AddToCart';
                    case pt:
                        return 'ProductView';
                    case vt:
                        return 'PageView';
                    case wt:
                        return 'UserIdentifierCollected';
                    case lt:
                        return 'CartUpdated';
                    case bt:
                        return 'SortAction';
                    case Et:
                        return 'RemoveFromCart';
                    case ht:
                        return 'CartView';
                    case It:
                        return 'SearchSubmit';
                    case Ct:
                        return 'CollectionView';
                    case At:
                        return 'MetaPixelFired';
                    default:
                        throw new Error('Unsupported event type: '.concat(e))
                }
            }(null === (i = n.meta) || void 0 === i ? void 0 : i.dataType),
            s = function(e) {
                var t = {},
                    n = zu('email', e.email);
                n && (t.encryptedEmail = $u(n));
                var r = zu('phone', e.phone);
                r && (t.encryptedPhone = $u(r));
                var i = function() {
                    var e = rn(Object.keys(Wu).map(Number));
                    if (!e) return [];
                    var t = [];
                    return e.forEach((function(e) {
                        var n = e.vendor,
                            r = e.id,
                            i = e.name;
                        if (r)
                            if (n === Wt && i) {
                                var a = {
                                    idType: o = i === tn ? 'EdgetagId' : 'CustomId',
                                    value: r
                                };
                                i !== tn && (a.name = i), t.push(a)
                            } else if (n === en) t.push({
                            idType: Wu[n],
                            value: r,
                            name: i
                        });
                        else {
                            var o;
                            (o = Wu[n]) && t.push({
                                idType: o,
                                value: r
                            })
                        }
                    })), t
                }();
                i.length > 0 && (t.otherIdentifiers = i);
                return t
            }(n.data),
            d = function(e, t, n) {
                var r, i, a, o, c, u, s, d, l, f, v, p, m, g, y, _, h, E, C = null === (r = e.products) || void 0 === r ? void 0 : r[0];
                switch (t) {
                    case 'Purchase':
                        return {
                            eventType: 'Purchase',
                            orderId: n('orderId', e.orderId),
                            currency: null !== (i = n('currency', null == C ? void 0 : C.currency)) && void 0 !== i ? i : n('currency', null == C ? void 0 : C.cartCurrency),
                            orderTotal: n('cartTotal', null == C ? void 0 : C.cartTotal),
                            cart: {
                                cartTotal: n('cartTotal', null == C ? void 0 : C.cartTotal),
                                cartCoupon: n('cartCoupon', null !== (a = e.cartCoupon) && void 0 !== a ? a : null == C ? void 0 : C.cartCoupon),
                                cartDiscount: n('cartDiscount', null !== (o = e.cartDiscount) && void 0 !== o ? o : null == C ? void 0 : C.cartDiscount),
                                cartId: n('cartId', null !== (c = e.cartId) && void 0 !== c ? c : null == C ? void 0 : C.cartId)
                            },
                            products: Ku(null !== (u = e.items) && void 0 !== u ? u : e.products, n)
                        };
                    case 'AddToCart':
                        return {
                            eventType: 'AddToCart',
                            product: Ju(e, n),
                            currency: null !== (s = n('currency', e.currency)) && void 0 !== s ? s : n('currency', e.cartCurrency)
                        };
                    case 'ProductView':
                        return {
                            eventType: 'ProductView',
                            product: Ju(e, n),
                            currency: null !== (d = n('currency', e.currency)) && void 0 !== d ? d : n('currency', e.cartCurrency)
                        };
                    case 'RemoveFromCart':
                        return {
                            eventType: 'RemoveFromCart',
                            product: Ju(e, n)
                        };
                    case 'CartUpdated':
                        return {
                            eventType: 'CartUpdated',
                            currency: null !== (v = null !== (f = null !== (l = n('currency', e.currency)) && void 0 !== l ? l : n('currency', e.cartCurrency)) && void 0 !== f ? f : n('currency', null == C ? void 0 : C.currency)) && void 0 !== v ? v : n('currency', null == C ? void 0 : C.cartCurrency),
                            cart: {
                                cartTotal: n('cartTotal', e.cartTotal),
                                cartCoupon: n('cartCoupon', null !== (p = e.cartCoupon) && void 0 !== p ? p : null == C ? void 0 : C.cartCoupon),
                                cartDiscount: n('cartDiscount', e.cartDiscount),
                                cartId: n('cartId', e.cartId)
                            },
                            products: Ku(null !== (m = e.items) && void 0 !== m ? m : e.products, n)
                        };
                    case 'CartView':
                        return {
                            eventType: 'CartView',
                            currency: null !== (g = n('currency', e.currency)) && void 0 !== g ? g : n('currency', e.cartCurrency),
                            cart: {
                                cartTotal: n('cartTotal', e.cartTotal),
                                cartCoupon: n('cartCoupon', null !== (y = e.cartCoupon) && void 0 !== y ? y : null == C ? void 0 : C.cartCoupon),
                                cartDiscount: n('cartDiscount', e.cartDiscount),
                                cartId: n('cartId', e.cartId)
                            },
                            products: Ku(null !== (_ = e.items) && void 0 !== _ ? _ : e.products, n)
                        };
                    case 'SortAction':
                        return {
                            eventType: 'SortAction',
                            sortBy: n('sortBy', e.sortBy),
                            direction: 'desc' === n('direction', e.direction) ? 'desc' : 'asc'
                        };
                    case 'CollectionView':
                        return {
                            eventType: 'CollectionView',
                            collectionId: n('collectionId', e.collectionId),
                            collectionTitle: n('collectionTitle', e.collectionTitle),
                            products: Ku(null !== (h = e.items) && void 0 !== h ? h : e.products, n)
                        };
                    case 'SearchSubmit':
                        return {
                            eventType: 'SearchSubmit',
                            searchQuery: n('searchQuery', e.searchQuery),
                            products: Ku(null !== (E = e.items) && void 0 !== E ? E : e.products, n)
                        };
                    case 'MobileCustomEvent':
                        return {
                            eventType: 'MobileCustomEvent',
                            customProperties: e.customProperties || {}
                        };
                    case 'PageView':
                        return {
                            eventType: 'PageView'
                        };
                    case 'UserIdentifierCollected':
                        return {
                            eventType: 'UserIdentifierCollected',
                            identifiersSource: 'UNKNOWN_EVENT_SOURCE'
                        };
                    case 'MetaPixelFired':
                        return {
                            eventType: 'MetaPixelFired',
                            pixelEventType: n('pixelEventType', e.pixelEventType),
                            productId: n('productId', e.productId),
                            variantId: n('variantId', e.variantId),
                            orderId: n('orderId', e.orderId),
                            orderValue: n('orderValue', e.orderValue)
                        };
                    default:
                        return {
                            eventType: t
                        }
                }
            }(n.data, u, o),
            l = function(e, t, n, r, i) {
                var a = {};
                if ('ProductView' === n) {
                    var o = i('catalogFields', e.data.catalogFields);
                    o && (a.productCatalog = {
                        catalogFields: o
                    })
                }
                var c = function(e, t, n) {
                    var r, i, a, o, c = {};
                    (null === (r = e.meta) || void 0 === r ? void 0 : r.metaEventId) && (c.META_EVENT_ID = e.meta.metaEventId);
                    t[Ge] && (c.META_CLICK_ID = t[Ge]);
                    t[qe] && (c.META_BROWSER_ID = t[qe]);
                    null != t[Ye] && (c.META_HAS_CONSENTED = String(t[Ye]));
                    'FOCUS_OUT_SCRAPER_EVENT_SOURCE' !== (null === (i = e.meta) || void 0 === i ? void 0 : i.source) && 'BUTTON_CLICK_SCRAPER_EVENT_SOURCE' !== (null === (a = e.meta) || void 0 === a ? void 0 : a.source) && 'ENTER_KEY_SCRAPER_EVENT_SOURCE' !== (null === (o = e.meta) || void 0 === o ? void 0 : o.source) || (c.identifiersSource = e.meta.source);
                    n && (n.hmid && (c.MERKURY_HMID = n.hmid), null != n.confidenceScore && (c.MERKURY_CONFIDENCE_SCORE = n.confidenceScore), n.hashedEmail && (c.MERKURY_HASHED_EMAIL = n.hashedEmail), c.MERKURY_HAS_EMAIL = n.hasEmail);
                    try {
                        var u = localStorage.getItem('taboola global:user-id');
                        u && (c.TABOOLA_USER_ID = u)
                    } catch (e) {}
                    return c
                }(e, t, r);
                Object.keys(c).length > 0 && (a.identity = c);
                return a
            }(n, e, u, qu(e[Be]), o);
        return t(t({}, c), {
            eventType: u,
            identifiers: s,
            eventMetadata: d,
            genericMetadata: l
        })
    }

    function $u(e) {
        var t = (new TextEncoder).encode(e),
            n = Array.from(t, (function(e) {
                return String.fromCharCode(e)
            })).join('');
        return btoa(n)
    }
    var Wu = ((Vu = {})[qt] = 'ShopifyId', Vu[Yt] = 'KlaviyoId', Vu[$t] = 'ClientUserId', Vu[Wt] = 'CustomId', Vu[Kt] = 'BluecoreId', Vu[Jt] = 'ShopifyY', Vu[Xt] = 'SalesforceId', Vu[zt] = 'SalesforceMcId', Vu[Zt] = 'CordialId', Vu[Qt] = 'AttnEatId', Vu[en] = 'GenericClickId', Vu);

    function Ku(e, t) {
        if (Array.isArray(e)) return e.map((function(e) {
            return Ju(e, t)
        }))
    }

    function Ju(e, t) {
        var n, r;
        if (!e) return {};
        var i, a, o, c = t('category', e.category),
            u = (i = e.quantity, a = Xu('quantity', i), o = '' === a || void 0 === a ? 1 : Number(a), Number.isInteger(o) ? o : 1);
        return {
            productId: null !== (n = t('productId', e.sku)) && void 0 !== n ? n : t('productId', e.productId),
            variantId: t('variantId', e.subProductId),
            name: t('name', e.name),
            variantName: t('variantName', e.variantName),
            imageUrl: t('image', e.image),
            categories: c ? [c] : void 0,
            price: t('price', e.price),
            quantity: u,
            productUrl: null !== (r = t('productUrl', e.productUrl)) && void 0 !== r ? r : t('productUrl', e.url)
        }
    }

    function Xu(e, t, n) {
        return void 0 === n && (n = !1), zu(e, t, n)
    }

    function zu(e, t, n) {
        if (void 0 === n && (n = !1), '' !== t && ('number' == typeof t || 'string' == typeof t)) return function(e, t, n) {
            var r = (void 0 === n ? {} : n).epp,
                i = void 0 !== r && r;
            Array.isArray(t) && (t = t.join(','));
            var a = {
                phone: fn,
                price: function(e) {
                    return bn(e, {
                        epp: i,
                        kind: 'auto'
                    })
                },
                quantity: gn,
                email: pn,
                cartTotal: function(e) {
                    return bn(e, {
                        epp: i,
                        kind: 'auto'
                    })
                },
                orderId: _n,
                image: hn
            };
            return a[e] && (t = a[e](t)), 'string' == typeof t && (t = yn(t)), t
        }(e, t, {
            epp: n
        })
    }

    function Zu(e, n) {
        var r, i, a = null === (r = e.meta) || void 0 === r ? void 0 : r.dataType;
        if (a && n.has(a)) try {
            var o = null === (i = e.data) || void 0 === i ? void 0 : i.orderId,
                c = t(t({
                    type: a
                }, 'string' == typeof o && o ? {
                    orderId: o
                } : {}), {
                    timestamp: Date.now()
                });
            (function(e = window) {
                const t = e;
                let n = t[Bt];
                if (!n) {
                    const e = [];
                    n = {
                        queue: e,
                        func: t => e.push(t)
                    }, t[Bt] = n
                }
                return n
            })().func(c)
        } catch (e) {}
    }

    function Qu(e, t, n) {
        var r = function(e, t, n) {
            return Yu(e, t, n)
        }(e, t, n);
        return es(r, ''.concat(B, '/ct-ev'))
    }

    function es(e, t) {
        var n;
        try {
            if (e && 'function' == typeof(null === (n = null === window || void 0 === window ? void 0 : window.navigator) || void 0 === n ? void 0 : n.sendBeacon)) {
                var r = new URLSearchParams;
                return r.set('d', JSON.stringify(e)), navigator.sendBeacon(t, r)
            }
            return !1
        } catch (e) {
            return !1
        }
    }

    function ts(e) {
        var t = function(e) {
            const t = new Set;
            if (!e ? .cls) return t;
            for (const n of e.cls) {
                const e = 'string' == typeof n ? n : n.type;
                Dt[e] ? .forEach((e => t.add(e)))
            }
            return t
        }(e[Nt]);
        return function(i, a) {
            var o;
            if ((Fa(a) || ! function(e, t) {
                    var n, r;
                    return null != (null === (n = t.meta) || void 0 === n ? void 0 : n.dataType) && null != e[ze] && e[ze][null === (r = t.meta) || void 0 === r ? void 0 : r.dataType]
                }(e, a)) && (Zu(a, t), (null === (o = a.meta) || void 0 === o ? void 0 : o.dataType) && i[Be]))
                if (Ua(e))(function(e, t, i) {
                    return n(this, 0, void 0, (function() {
                        var n, a;
                        return r(this, (function(r) {
                            switch (r.label) {
                                case 0:
                                    return [4, Gu(e, t, i)];
                                case 1:
                                    return n = r.sent(), a = ''.concat(i[rt], '/sst-ev'), [2, es(n, a)]
                            }
                        }))
                    }))
                })(i, a, e).catch((function(e) {}));
                else try {
                    Qu(i, a, e)
                } catch (e) {}
        }
    }
    var ns = function() {
            var e = function() {
                var e = O('OptanonConsent');
                if (e) {
                    var t = new URLSearchParams(e),
                        n = Object.fromEntries(t);
                    if (n.groups) {
                        var r = n.groups.split(',').reduce((function(e, t) {
                            var n = t.split(':'),
                                r = n[0],
                                i = n[1];
                            return e[r] = i, e
                        }), {});
                        return r
                    }
                }
            }();
            if (e) return {
                getMetaConsent: function() {
                    return function(e) {
                        return 0 === Object.keys(e).length || St.every((function(t) {
                            return t.every((function(t) {
                                return !(t in e) || '0' !== e[t]
                            }))
                        }))
                    }(e)
                }
            }
        },
        rs = function(e) {
            var t = ns();
            if (t) return t;
            var n = function() {
                if (window.Shopify && window.Shopify.customerPrivacy) return {
                    getMetaConsent: function() {
                        var e, t, n, r;
                        try {
                            var i = null === (t = null === (e = window.Shopify) || void 0 === e ? void 0 : e.customerPrivacy) || void 0 === t ? void 0 : t.marketingAllowed(),
                                a = null === (r = null === (n = window.Shopify) || void 0 === n ? void 0 : n.customerPrivacy) || void 0 === r ? void 0 : r.saleOfDataAllowed();
                            return Boolean(i && a)
                        } catch (e) {
                            return !0
                        }
                    }
                }
            }();
            return n || void 0
        },
        is = function(e, t) {
            var n, r = rs();
            if (r) {
                var i = ((n = {})[Ye] = function(e, t) {
                    var n;
                    if (null === (n = t[Je]) || void 0 === n ? void 0 : n[Ot]) return e.getMetaConsent()
                }(r, e), n);
                Object.values(i).every((function(e) {
                    return void 0 === e
                })) || t(ma(i))
            }
        };
    n(void 0, 0, void 0, (function() {
        var e;
        return r(this, (function(t) {
            switch (t.label) {
                case 0:
                    if (null === (e = window.Shopify) || void 0 === e ? void 0 : e.customerPrivacy) return [2];
                    t.label = 1;
                case 1:
                    return t.trys.push([1, 3, , 4]), [4, new Promise((function(e, t) {
                        var n, r;
                        null === (r = null === (n = window.Shopify) || void 0 === n ? void 0 : n.loadFeatures) || void 0 === r || r.call(n, [{
                            name: 'consent-tracking-api',
                            version: '0.1'
                        }], (function(n) {
                            if (n) return t(n);
                            e()
                        }))
                    }))];
                case 2:
                    return t.sent(), [3, 4];
                case 3:
                    return t.sent(), [2];
                case 4:
                    return [2]
            }
        }))
    }));
    var as = function(e) {
        var t = localStorage.getItem('attn_load_collect');
        null === t && (t = (Math.random() < e).toString());
        if (localStorage.setItem('attn_load_collect', t), 'true' === t) {
            var n = document.createElement('script'),
                r = ''.concat('/cdn.attn.tv/tag', '/').concat(k, '/collector.js');
            n.src = r, n.async = !0, document.body.appendChild(n)
        }
    };

    function os() {
        var e;
        if (null != window.attn_d0x0b_evt && window.attn_d0x0b_evt.length > 0) {
            var t = null === (e = window.attentive) || void 0 === e ? void 0 : e.analytics;
            if (!t) return;
            for (var n = 0, r = window.attn_d0x0b_evt; n < r.length; n++) {
                var i = r[n],
                    a = i.func,
                    o = i.args;
                'object' == typeof t && 'function' == typeof t[a] && t[a].apply(null, o)
            }
        }
    }
    var cs = function() {
        !0 !== window.attn_tag_initialized && function(e) {
            n(this, 0, void 0, (function() {
                var t, n, i;
                return r(this, (function(r) {
                    switch (r.label) {
                        case 0:
                            document.removeEventListener('DOMContentLoaded', cs), performance.mark(w.TagCoreLoaded), window.attn_tag_initialized = !0, r.label = 1;
                        case 1:
                            return r.trys.push([1, 3, , 4]), t = JSON.parse(atob(e)), (n = t.vu) && n.length > 0 && !n.some((function(e) {
                                return window.location.hostname.endsWith(e)
                            })) ? [2] : [4, us(t)];
                        case 2:
                            return r.sent() && ((i = []).push(Uu()), i.push(vu()), i.push(function() {
                                var e, t, n, r = !1,
                                    i = [],
                                    a = function(e, t, a) {
                                        r ? n(e, t) : i.push([e, t, a])
                                    };
                                return Tn(((e = {})[at] = function(e, o) {
                                    t = o.data.clientConfiguration, n = ts(t), r = !0, i.forEach((function(e) {
                                        a.apply(void 0, e)
                                    })), i = []
                                }, e[dt] = a, e))
                            }()), i.push(function() {
                                var e, t, n = ((e = {})[at] = function(e, n, r) {
                                    var i, a = r.dispatch;
                                    (null === (i = (t = n.data.clientConfiguration)[Je]) || void 0 === i ? void 0 : i[Ot]) && is(t, a)
                                }, e);
                                return Tn(n)
                            }()), i.push(function() {
                                var e, t;
                                return Tn(((e = {})[at] = function(e, n) {
                                    var r, i = null === (r = null == (t = n.data.clientConfiguration) ? void 0 : t[Nt]) || void 0 === r ? void 0 : r.p;
                                    i && i > 0 && as(i)
                                }, e))
                            }()), i.push(Fu()), i.push(da()), window.attentive = Ba({
                                clientConfiguration: t,
                                services: i
                            }), queueMicrotask(os)), [3, 4];
                        case 3:
                            return jt('8', r.sent()), [3, 4];
                        case 4:
                            return [2]
                    }
                }))
            }))
        }(window.attn_d0x0b_cfg)
    };

    function us(e) {
        return new Promise((function(t, n) {
            if (e[Xe] && e[$e]) {
                if (ss('enable')) return void t(!0);
                var r = function() {
                    ss('enable') && (window.removeEventListener('attn_queued_sdk_event', r), t(!0))
                };
                window.addEventListener('attn_queued_sdk_event', r)
            } else t(!0)
        }))
    }

    function ss(e) {
        var t;
        return null === (t = null === window || void 0 === window ? void 0 : window.attn_d0x0b_evt) || void 0 === t ? void 0 : t.find((function(t) {
            return t.func === e
        }))
    }
    window.attn_d0x0b_cfg && ('loading' === document.readyState ? document.addEventListener('DOMContentLoaded', cs) : cs())
}();
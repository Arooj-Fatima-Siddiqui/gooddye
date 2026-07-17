/*! For license information please see vendors~Render~customerHubRoot.049a6684701e0bab34d6.js.LICENSE.txt */
(self.webpackChunk_klaviyo_onsite_modules = self.webpackChunk_klaviyo_onsite_modules || []).push([
    [6037], {
        67895: function(e) {
            function t() {
                return e.exports = t = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var o in n)({}).hasOwnProperty.call(n, o) && (e[o] = n[o])
                    }
                    return e
                }, e.exports.__esModule = !0, e.exports.default = e.exports, t.apply(null, arguments)
            }
            e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports
        },
        12083: function(e, t) {
            var n;
            ! function() {
                "use strict";
                var o = {}.hasOwnProperty;

                function r() {
                    for (var e = "", t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        n && (e = a(e, i(n)))
                    }
                    return e
                }

                function i(e) {
                    if ("string" == typeof e || "number" == typeof e) return e;
                    if ("object" != typeof e) return "";
                    if (Array.isArray(e)) return r.apply(null, e);
                    if (e.toString !== Object.prototype.toString && !e.toString.toString().includes("[native code]")) return e.toString();
                    var t = "";
                    for (var n in e) o.call(e, n) && e[n] && (t = a(t, n));
                    return t
                }

                function a(e, t) {
                    return t ? e ? e + " " + t : e + t : e
                }
                e.exports ? (r.default = r, e.exports = r) : void 0 === (n = function() {
                    return r
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        37153: function(e, t, n) {
            "use strict";
            n.d(t, {
                Z: function() {
                    return ae
                }
            });
            const {
                entries: o,
                setPrototypeOf: r,
                isFrozen: i,
                getPrototypeOf: a,
                getOwnPropertyDescriptor: l
            } = Object;
            let {
                freeze: c,
                seal: s,
                create: u
            } = Object, {
                apply: m,
                construct: p
            } = "undefined" != typeof Reflect && Reflect;
            c || (c = function(e) {
                return e
            }), s || (s = function(e) {
                return e
            }), m || (m = function(e, t, n) {
                return e.apply(t, n)
            }), p || (p = function(e, t) {
                return new e(...t)
            });
            const f = R(Array.prototype.forEach),
                d = R(Array.prototype.pop),
                h = R(Array.prototype.push),
                g = R(String.prototype.toLowerCase),
                y = R(String.prototype.toString),
                T = R(String.prototype.match),
                E = R(String.prototype.replace),
                _ = R(String.prototype.indexOf),
                A = R(String.prototype.trim),
                b = R(Object.prototype.hasOwnProperty),
                N = R(RegExp.prototype.test),
                S = (v = TypeError, function() {
                    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return p(v, t)
                });
            var v;

            function R(e) {
                return function(t) {
                    for (var n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) o[r - 1] = arguments[r];
                    return m(e, t, o)
                }
            }

            function w(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : g;
                r && r(e, null);
                let o = t.length;
                for (; o--;) {
                    let r = t[o];
                    if ("string" == typeof r) {
                        const e = n(r);
                        e !== r && (i(t) || (t[o] = e), r = e)
                    }
                    e[r] = !0
                }
                return e
            }

            function x(e) {
                for (let t = 0; t < e.length; t++) {
                    b(e, t) || (e[t] = null)
                }
                return e
            }

            function C(e) {
                const t = u(null);
                for (const [n, r] of o(e)) {
                    b(e, n) && (Array.isArray(r) ? t[n] = x(r) : r && "object" == typeof r && r.constructor === Object ? t[n] = C(r) : t[n] = r)
                }
                return t
            }

            function L(e, t) {
                for (; null !== e;) {
                    const n = l(e, t);
                    if (n) {
                        if (n.get) return R(n.get);
                        if ("function" == typeof n.value) return R(n.value)
                    }
                    e = a(e)
                }
                return function() {
                    return null
                }
            }
            const O = c(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
                D = c(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
                k = c(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
                M = c(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
                I = c(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
                U = c(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
                P = c(["#text"]),
                F = c(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]),
                H = c(["accent-height", "accumulate", "additive", "alignment-baseline", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
                z = c(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
                B = c(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
                W = s(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
                G = s(/<%[\w\W]*|[\w\W]*%>/gm),
                j = s(/\${[\w\W]*}/gm),
                Y = s(/^data-[\-\w.\u00B7-\uFFFF]/),
                X = s(/^aria-[\-\w]+$/),
                q = s(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
                $ = s(/^(?:\w+script|data):/i),
                K = s(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
                V = s(/^html$/i),
                Z = s(/^[a-z][.\w]*(-[.\w]+)+$/i);
            var J = Object.freeze({
                __proto__: null,
                MUSTACHE_EXPR: W,
                ERB_EXPR: G,
                TMPLIT_EXPR: j,
                DATA_ATTR: Y,
                ARIA_ATTR: X,
                IS_ALLOWED_URI: q,
                IS_SCRIPT_OR_DATA: $,
                ATTR_WHITESPACE: K,
                DOCTYPE_NAME: V,
                CUSTOM_ELEMENT: Z
            });
            const Q = 1,
                ee = 3,
                te = 7,
                ne = 8,
                oe = 9,
                re = function() {
                    return "undefined" == typeof window ? null : window
                },
                ie = function(e, t) {
                    if ("object" != typeof e || "function" != typeof e.createPolicy) return null;
                    let n = null;
                    const o = "data-tt-policy-suffix";
                    t && t.hasAttribute(o) && (n = t.getAttribute(o));
                    const r = "dompurify" + (n ? "#" + n : "");
                    try {
                        return e.createPolicy(r, {
                            createHTML: e => e,
                            createScriptURL: e => e
                        })
                    } catch (e) {
                        return console.warn("TrustedTypes policy " + r + " could not be created."), null
                    }
                };
            var ae = function e() {
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : re();
                const n = t => e(t);
                if (n.version = "3.1.6", n.removed = [], !t || !t.document || t.document.nodeType !== oe) return n.isSupported = !1, n;
                let {
                    document: r
                } = t;
                const i = r,
                    a = i.currentScript,
                    {
                        DocumentFragment: l,
                        HTMLTemplateElement: s,
                        Node: m,
                        Element: p,
                        NodeFilter: v,
                        NamedNodeMap: R = t.NamedNodeMap || t.MozNamedAttrMap,
                        HTMLFormElement: x,
                        DOMParser: W,
                        trustedTypes: G
                    } = t,
                    j = p.prototype,
                    Y = L(j, "cloneNode"),
                    X = L(j, "remove"),
                    $ = L(j, "nextSibling"),
                    K = L(j, "childNodes"),
                    Z = L(j, "parentNode");
                if ("function" == typeof s) {
                    const e = r.createElement("template");
                    e.content && e.content.ownerDocument && (r = e.content.ownerDocument)
                }
                let ae, le = "";
                const {
                    implementation: ce,
                    createNodeIterator: se,
                    createDocumentFragment: ue,
                    getElementsByTagName: me
                } = r, {
                    importNode: pe
                } = i;
                let fe = {};
                n.isSupported = "function" == typeof o && "function" == typeof Z && ce && void 0 !== ce.createHTMLDocument;
                const {
                    MUSTACHE_EXPR: de,
                    ERB_EXPR: he,
                    TMPLIT_EXPR: ge,
                    DATA_ATTR: ye,
                    ARIA_ATTR: Te,
                    IS_SCRIPT_OR_DATA: Ee,
                    ATTR_WHITESPACE: _e,
                    CUSTOM_ELEMENT: Ae
                } = J;
                let {
                    IS_ALLOWED_URI: be
                } = J, Ne = null;
                const Se = w({}, [...O, ...D, ...k, ...I, ...P]);
                let ve = null;
                const Re = w({}, [...F, ...H, ...z, ...B]);
                let we = Object.seal(u(null, {
                        tagNameCheck: {
                            writable: !0,
                            configurable: !1,
                            enumerable: !0,
                            value: null
                        },
                        attributeNameCheck: {
                            writable: !0,
                            configurable: !1,
                            enumerable: !0,
                            value: null
                        },
                        allowCustomizedBuiltInElements: {
                            writable: !0,
                            configurable: !1,
                            enumerable: !0,
                            value: !1
                        }
                    })),
                    xe = null,
                    Ce = null,
                    Le = !0,
                    Oe = !0,
                    De = !1,
                    ke = !0,
                    Me = !1,
                    Ie = !0,
                    Ue = !1,
                    Pe = !1,
                    Fe = !1,
                    He = !1,
                    ze = !1,
                    Be = !1,
                    We = !0,
                    Ge = !1;
                const je = "user-content-";
                let Ye = !0,
                    Xe = !1,
                    qe = {},
                    $e = null;
                const Ke = w({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
                let Ve = null;
                const Ze = w({}, ["audio", "video", "img", "source", "image", "track"]);
                let Je = null;
                const Qe = w({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
                    et = "http://www.w3.org/1998/Math/MathML",
                    tt = "http://www.w3.org/2000/svg",
                    nt = "http://www.w3.org/1999/xhtml";
                let ot = nt,
                    rt = !1,
                    it = null;
                const at = w({}, [et, tt, nt], y);
                let lt = null;
                const ct = ["application/xhtml+xml", "text/html"],
                    st = "text/html";
                let ut = null,
                    mt = null;
                const pt = r.createElement("form"),
                    ft = function(e) {
                        return e instanceof RegExp || e instanceof Function
                    },
                    dt = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        if (!mt || mt !== e) {
                            if (e && "object" == typeof e || (e = {}), e = C(e), lt = -1 === ct.indexOf(e.PARSER_MEDIA_TYPE) ? st : e.PARSER_MEDIA_TYPE, ut = "application/xhtml+xml" === lt ? y : g, Ne = b(e, "ALLOWED_TAGS") ? w({}, e.ALLOWED_TAGS, ut) : Se, ve = b(e, "ALLOWED_ATTR") ? w({}, e.ALLOWED_ATTR, ut) : Re, it = b(e, "ALLOWED_NAMESPACES") ? w({}, e.ALLOWED_NAMESPACES, y) : at, Je = b(e, "ADD_URI_SAFE_ATTR") ? w(C(Qe), e.ADD_URI_SAFE_ATTR, ut) : Qe, Ve = b(e, "ADD_DATA_URI_TAGS") ? w(C(Ze), e.ADD_DATA_URI_TAGS, ut) : Ze, $e = b(e, "FORBID_CONTENTS") ? w({}, e.FORBID_CONTENTS, ut) : Ke, xe = b(e, "FORBID_TAGS") ? w({}, e.FORBID_TAGS, ut) : {}, Ce = b(e, "FORBID_ATTR") ? w({}, e.FORBID_ATTR, ut) : {}, qe = !!b(e, "USE_PROFILES") && e.USE_PROFILES, Le = !1 !== e.ALLOW_ARIA_ATTR, Oe = !1 !== e.ALLOW_DATA_ATTR, De = e.ALLOW_UNKNOWN_PROTOCOLS || !1, ke = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, Me = e.SAFE_FOR_TEMPLATES || !1, Ie = !1 !== e.SAFE_FOR_XML, Ue = e.WHOLE_DOCUMENT || !1, He = e.RETURN_DOM || !1, ze = e.RETURN_DOM_FRAGMENT || !1, Be = e.RETURN_TRUSTED_TYPE || !1, Fe = e.FORCE_BODY || !1, We = !1 !== e.SANITIZE_DOM, Ge = e.SANITIZE_NAMED_PROPS || !1, Ye = !1 !== e.KEEP_CONTENT, Xe = e.IN_PLACE || !1, be = e.ALLOWED_URI_REGEXP || q, ot = e.NAMESPACE || nt, we = e.CUSTOM_ELEMENT_HANDLING || {}, e.CUSTOM_ELEMENT_HANDLING && ft(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (we.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e.CUSTOM_ELEMENT_HANDLING && ft(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (we.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e.CUSTOM_ELEMENT_HANDLING && "boolean" == typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (we.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), Me && (Oe = !1), ze && (He = !0), qe && (Ne = w({}, P), ve = [], !0 === qe.html && (w(Ne, O), w(ve, F)), !0 === qe.svg && (w(Ne, D), w(ve, H), w(ve, B)), !0 === qe.svgFilters && (w(Ne, k), w(ve, H), w(ve, B)), !0 === qe.mathMl && (w(Ne, I), w(ve, z), w(ve, B))), e.ADD_TAGS && (Ne === Se && (Ne = C(Ne)), w(Ne, e.ADD_TAGS, ut)), e.ADD_ATTR && (ve === Re && (ve = C(ve)), w(ve, e.ADD_ATTR, ut)), e.ADD_URI_SAFE_ATTR && w(Je, e.ADD_URI_SAFE_ATTR, ut), e.FORBID_CONTENTS && ($e === Ke && ($e = C($e)), w($e, e.FORBID_CONTENTS, ut)), Ye && (Ne["#text"] = !0), Ue && w(Ne, ["html", "head", "body"]), Ne.table && (w(Ne, ["tbody"]), delete xe.tbody), e.TRUSTED_TYPES_POLICY) {
                                if ("function" != typeof e.TRUSTED_TYPES_POLICY.createHTML) throw S('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                                if ("function" != typeof e.TRUSTED_TYPES_POLICY.createScriptURL) throw S('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                                ae = e.TRUSTED_TYPES_POLICY, le = ae.createHTML("")
                            } else void 0 === ae && (ae = ie(G, a)), null !== ae && "string" == typeof le && (le = ae.createHTML(""));
                            c && c(e), mt = e
                        }
                    },
                    ht = w({}, ["mi", "mo", "mn", "ms", "mtext"]),
                    gt = w({}, ["foreignobject", "annotation-xml"]),
                    yt = w({}, ["title", "style", "font", "a", "script"]),
                    Tt = w({}, [...D, ...k, ...M]),
                    Et = w({}, [...I, ...U]),
                    _t = function(e) {
                        let t = Z(e);
                        t && t.tagName || (t = {
                            namespaceURI: ot,
                            tagName: "template"
                        });
                        const n = g(e.tagName),
                            o = g(t.tagName);
                        return !!it[e.namespaceURI] && (e.namespaceURI === tt ? t.namespaceURI === nt ? "svg" === n : t.namespaceURI === et ? "svg" === n && ("annotation-xml" === o || ht[o]) : Boolean(Tt[n]) : e.namespaceURI === et ? t.namespaceURI === nt ? "math" === n : t.namespaceURI === tt ? "math" === n && gt[o] : Boolean(Et[n]) : e.namespaceURI === nt ? !(t.namespaceURI === tt && !gt[o]) && (!(t.namespaceURI === et && !ht[o]) && (!Et[n] && (yt[n] || !Tt[n]))) : !("application/xhtml+xml" !== lt || !it[e.namespaceURI]))
                    },
                    At = function(e) {
                        h(n.removed, {
                            element: e
                        });
                        try {
                            Z(e).removeChild(e)
                        } catch (t) {
                            X(e)
                        }
                    },
                    bt = function(e, t) {
                        try {
                            h(n.removed, {
                                attribute: t.getAttributeNode(e),
                                from: t
                            })
                        } catch (e) {
                            h(n.removed, {
                                attribute: null,
                                from: t
                            })
                        }
                        if (t.removeAttribute(e), "is" === e && !ve[e])
                            if (He || ze) try {
                                At(t)
                            } catch (e) {} else try {
                                t.setAttribute(e, "")
                            } catch (e) {}
                    },
                    Nt = function(e) {
                        let t = null,
                            n = null;
                        if (Fe) e = "<remove></remove>" + e;
                        else {
                            const t = T(e, /^[\r\n\t ]+/);
                            n = t && t[0]
                        }
                        "application/xhtml+xml" === lt && ot === nt && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
                        const o = ae ? ae.createHTML(e) : e;
                        if (ot === nt) try {
                            t = (new W).parseFromString(o, lt)
                        } catch (e) {}
                        if (!t || !t.documentElement) {
                            t = ce.createDocument(ot, "template", null);
                            try {
                                t.documentElement.innerHTML = rt ? le : o
                            } catch (e) {}
                        }
                        const i = t.body || t.documentElement;
                        return e && n && i.insertBefore(r.createTextNode(n), i.childNodes[0] || null), ot === nt ? me.call(t, Ue ? "html" : "body")[0] : Ue ? t.documentElement : i
                    },
                    St = function(e) {
                        return se.call(e.ownerDocument || e, e, v.SHOW_ELEMENT | v.SHOW_COMMENT | v.SHOW_TEXT | v.SHOW_PROCESSING_INSTRUCTION | v.SHOW_CDATA_SECTION, null)
                    },
                    vt = function(e) {
                        return e instanceof x && ("string" != typeof e.nodeName || "string" != typeof e.textContent || "function" != typeof e.removeChild || !(e.attributes instanceof R) || "function" != typeof e.removeAttribute || "function" != typeof e.setAttribute || "string" != typeof e.namespaceURI || "function" != typeof e.insertBefore || "function" != typeof e.hasChildNodes)
                    },
                    Rt = function(e) {
                        return "function" == typeof m && e instanceof m
                    },
                    wt = function(e, t, o) {
                        fe[e] && f(fe[e], (e => {
                            e.call(n, t, o, mt)
                        }))
                    },
                    xt = function(e) {
                        let t = null;
                        if (wt("beforeSanitizeElements", e, null), vt(e)) return At(e), !0;
                        const o = ut(e.nodeName);
                        if (wt("uponSanitizeElement", e, {
                                tagName: o,
                                allowedTags: Ne
                            }), e.hasChildNodes() && !Rt(e.firstElementChild) && N(/<[/\w]/g, e.innerHTML) && N(/<[/\w]/g, e.textContent)) return At(e), !0;
                        if (e.nodeType === te) return At(e), !0;
                        if (Ie && e.nodeType === ne && N(/<[/\w]/g, e.data)) return At(e), !0;
                        if (!Ne[o] || xe[o]) {
                            if (!xe[o] && Lt(o)) {
                                if (we.tagNameCheck instanceof RegExp && N(we.tagNameCheck, o)) return !1;
                                if (we.tagNameCheck instanceof Function && we.tagNameCheck(o)) return !1
                            }
                            if (Ye && !$e[o]) {
                                const t = Z(e) || e.parentNode,
                                    n = K(e) || e.childNodes;
                                if (n && t) {
                                    for (let o = n.length - 1; o >= 0; --o) {
                                        const r = Y(n[o], !0);
                                        r.__removalCount = (e.__removalCount || 0) + 1, t.insertBefore(r, $(e))
                                    }
                                }
                            }
                            return At(e), !0
                        }
                        return e instanceof p && !_t(e) ? (At(e), !0) : "noscript" !== o && "noembed" !== o && "noframes" !== o || !N(/<\/no(script|embed|frames)/i, e.innerHTML) ? (Me && e.nodeType === ee && (t = e.textContent, f([de, he, ge], (e => {
                            t = E(t, e, " ")
                        })), e.textContent !== t && (h(n.removed, {
                            element: e.cloneNode()
                        }), e.textContent = t)), wt("afterSanitizeElements", e, null), !1) : (At(e), !0)
                    },
                    Ct = function(e, t, n) {
                        if (We && ("id" === t || "name" === t) && (n in r || n in pt)) return !1;
                        if (Oe && !Ce[t] && N(ye, t));
                        else if (Le && N(Te, t));
                        else if (!ve[t] || Ce[t]) {
                            if (!(Lt(e) && (we.tagNameCheck instanceof RegExp && N(we.tagNameCheck, e) || we.tagNameCheck instanceof Function && we.tagNameCheck(e)) && (we.attributeNameCheck instanceof RegExp && N(we.attributeNameCheck, t) || we.attributeNameCheck instanceof Function && we.attributeNameCheck(t)) || "is" === t && we.allowCustomizedBuiltInElements && (we.tagNameCheck instanceof RegExp && N(we.tagNameCheck, n) || we.tagNameCheck instanceof Function && we.tagNameCheck(n)))) return !1
                        } else if (Je[t]);
                        else if (N(be, E(n, _e, "")));
                        else if ("src" !== t && "xlink:href" !== t && "href" !== t || "script" === e || 0 !== _(n, "data:") || !Ve[e]) {
                            if (De && !N(Ee, E(n, _e, "")));
                            else if (n) return !1
                        } else;
                        return !0
                    },
                    Lt = function(e) {
                        return "annotation-xml" !== e && T(e, Ae)
                    },
                    Ot = function(e) {
                        wt("beforeSanitizeAttributes", e, null);
                        const {
                            attributes: t
                        } = e;
                        if (!t) return;
                        const o = {
                            attrName: "",
                            attrValue: "",
                            keepAttr: !0,
                            allowedAttributes: ve
                        };
                        let r = t.length;
                        for (; r--;) {
                            const i = t[r],
                                {
                                    name: a,
                                    namespaceURI: l,
                                    value: c
                                } = i,
                                s = ut(a);
                            let u = "value" === a ? c : A(c);
                            if (o.attrName = s, o.attrValue = u, o.keepAttr = !0, o.forceKeepAttr = void 0, wt("uponSanitizeAttribute", e, o), u = o.attrValue, Ie && N(/((--!?|])>)|<\/(style|title)/i, u)) {
                                bt(a, e);
                                continue
                            }
                            if (o.forceKeepAttr) continue;
                            if (bt(a, e), !o.keepAttr) continue;
                            if (!ke && N(/\/>/i, u)) {
                                bt(a, e);
                                continue
                            }
                            Me && f([de, he, ge], (e => {
                                u = E(u, e, " ")
                            }));
                            const m = ut(e.nodeName);
                            if (Ct(m, s, u)) {
                                if (!Ge || "id" !== s && "name" !== s || (bt(a, e), u = je + u), ae && "object" == typeof G && "function" == typeof G.getAttributeType)
                                    if (l);
                                    else switch (G.getAttributeType(m, s)) {
                                        case "TrustedHTML":
                                            u = ae.createHTML(u);
                                            break;
                                        case "TrustedScriptURL":
                                            u = ae.createScriptURL(u)
                                    }
                                try {
                                    l ? e.setAttributeNS(l, a, u) : e.setAttribute(a, u), vt(e) ? At(e) : d(n.removed)
                                } catch (e) {}
                            }
                        }
                        wt("afterSanitizeAttributes", e, null)
                    },
                    Dt = function e(t) {
                        let n = null;
                        const o = St(t);
                        for (wt("beforeSanitizeShadowDOM", t, null); n = o.nextNode();) wt("uponSanitizeShadowNode", n, null), xt(n) || (n.content instanceof l && e(n.content), Ot(n));
                        wt("afterSanitizeShadowDOM", t, null)
                    };
                return n.sanitize = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        o = null,
                        r = null,
                        a = null,
                        c = null;
                    if (rt = !e, rt && (e = "\x3c!--\x3e"), "string" != typeof e && !Rt(e)) {
                        if ("function" != typeof e.toString) throw S("toString is not a function");
                        if ("string" != typeof(e = e.toString())) throw S("dirty is not a string, aborting")
                    }
                    if (!n.isSupported) return e;
                    if (Pe || dt(t), n.removed = [], "string" == typeof e && (Xe = !1), Xe) {
                        if (e.nodeName) {
                            const t = ut(e.nodeName);
                            if (!Ne[t] || xe[t]) throw S("root node is forbidden and cannot be sanitized in-place")
                        }
                    } else if (e instanceof m) o = Nt("\x3c!----\x3e"), r = o.ownerDocument.importNode(e, !0), r.nodeType === Q && "BODY" === r.nodeName || "HTML" === r.nodeName ? o = r : o.appendChild(r);
                    else {
                        if (!He && !Me && !Ue && -1 === e.indexOf("<")) return ae && Be ? ae.createHTML(e) : e;
                        if (o = Nt(e), !o) return He ? null : Be ? le : ""
                    }
                    o && Fe && At(o.firstChild);
                    const s = St(Xe ? e : o);
                    for (; a = s.nextNode();) xt(a) || (a.content instanceof l && Dt(a.content), Ot(a));
                    if (Xe) return e;
                    if (He) {
                        if (ze)
                            for (c = ue.call(o.ownerDocument); o.firstChild;) c.appendChild(o.firstChild);
                        else c = o;
                        return (ve.shadowroot || ve.shadowrootmode) && (c = pe.call(i, c, !0)), c
                    }
                    let u = Ue ? o.outerHTML : o.innerHTML;
                    return Ue && Ne["!doctype"] && o.ownerDocument && o.ownerDocument.doctype && o.ownerDocument.doctype.name && N(V, o.ownerDocument.doctype.name) && (u = "<!DOCTYPE " + o.ownerDocument.doctype.name + ">\n" + u), Me && f([de, he, ge], (e => {
                        u = E(u, e, " ")
                    })), ae && Be ? ae.createHTML(u) : u
                }, n.setConfig = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    dt(e), Pe = !0
                }, n.clearConfig = function() {
                    mt = null, Pe = !1
                }, n.isValidAttribute = function(e, t, n) {
                    mt || dt({});
                    const o = ut(e),
                        r = ut(t);
                    return Ct(o, r, n)
                }, n.addHook = function(e, t) {
                    "function" == typeof t && (fe[e] = fe[e] || [], h(fe[e], t))
                }, n.removeHook = function(e) {
                    if (fe[e]) return d(fe[e])
                }, n.removeHooks = function(e) {
                    fe[e] && (fe[e] = [])
                }, n.removeAllHooks = function() {
                    fe = {}
                }, n
            }()
        }
    }
]);
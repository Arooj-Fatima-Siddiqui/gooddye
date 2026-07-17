var KLAVIYO_JS_REGEX = /(\/onsite\/js\/([a-zA-Z]{6})\/klaviyo\.js\?company_id=([a-zA-Z0-9]{6}).*|\/onsite\/js\/klaviyo\.js\?company_id=([a-zA-Z0-9]{6}).*)/,
    logMetric = function(e, o, t) {
        var n = {
            metric_group: "onsite",
            events: [{
                metric: o,
                log_to_statsd: !0,
                log_to_s3: !0,
                log_to_metrics_service: !1,
                event_details: t
            }]
        };
        fetch("/a.klaviyo.com/onsite/track-analytics?company_id=".concat(e), {
            headers: {
                accept: "application/json",
                "content-type": "application/json"
            },
            referrerPolicy: "strict-origin-when-cross-origin",
            body: JSON.stringify(n),
            method: "POST",
            mode: "cors",
            credentials: "omit"
        })
    };

function logFailedKlaviyoJsLoad(e, o, t) {
    logMetric(o, "klaviyoJsCompanyIdMisMatch", {
        script: e,
        templated_company_id: o,
        fastly_forwarded: t,
        hostname: window.location.hostname
    })
}

function logSupportedModuleLoadMethod(e, o) {
    logMetric(o, "klaviyoJsSupportedModuleLoadMethod", {
        method: e
    })
}! function(e, o) {
    var t = "V65aUw",
        n = JSON.parse("[]"),
        a = "true" === "True".toLowerCase(),
        r = JSON.parse("[\u0022onsite_customer_hub_identified_state_enabled\u0022, \u0022is_kservice_billing_enabled\u0022]"),
        s = new Set(null != r ? r : []),
        c = JSON.parse("[\u0022onsite_datadome_enabled\u0022]"),
        i = new Set(null != c ? c : []),
        d = null !== (e = JSON.parse("null")) && void 0 !== e ? e : void 0,
        l = "true" === "False".toLowerCase();
    if (!(document.currentScript && document.currentScript instanceof HTMLScriptElement && document.currentScript.src && document.currentScript.src.match(KLAVIYO_JS_REGEX)) || null !== (o = document.currentScript.src) && void 0 !== o && o.includes(t) || l) {
        var p = window.klaviyoModulesObject;
        if (window._learnq = window._learnq || [], window.__klKey = window.__klKey || t, p || (window._learnq.push(["account", t]), p = {
                companyId: t,
                loadTime: new Date,
                loadedModules: {},
                loadedCss: {},
                serverSideRendered: !0,
                assetSource: "build-preview/commit-0123e15d7c49372fc1ce26d674f9819704183a84/",
                v2Route: a,
                extendedIdIdentifiers: n,
                env: "web",
                featureFlags: s,
                hotsettings: i,
                serverSideCookies: d
            }, Object.defineProperty(window, "klaviyoModulesObject", {
                value: p,
                enumerable: !1
            })), t === p.companyId && p.serverSideRendered) {
            var u = {},
                m = document,
                y = m.head,
                v = "noModule" in m.createElement("script") || function() {
                    try {
                        return new Function('import("")'), !0
                    } catch (e) {
                        return !1
                    }
                }();
            if (Math.random() < .01) try {
                logSupportedModuleLoadMethod(v ? "esmodules" : "assets", t)
            } catch (e) {
                console.warn("Error logging supported module load method", e)
            }
            var f, _, w, h = JSON.parse(v ? "{\u0022static\u0022: {\u0022js\u0022: [\u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/fender_analytics.f04cbabb6f4337a1a032.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/static.11af62fb4e32ef9947e4.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.9dc7f9d71a901f928a40.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.7802e34c3ecc8a83265a.js?cb\u003D2\u0022]}, \u0022signup_forms\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.9dc7f9d71a901f928a40.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.7802e34c3ecc8a83265a.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms~client_identity~telemetry~onsite\u002Dtriggering\u002Dv2~.84f06bbcdc5310b095cd.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms~reviews~atlas~product_recommendations.cb17e1c10db346b210dc.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms.a899b049d575de74ade1.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/default~in_app_forms~signup_forms.79af70ca3fbf28c99eb4.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/signup_forms.1827f3087206af47b094.js?cb\u003D2\u0022]}, \u0022post_identification_sync\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.9dc7f9d71a901f928a40.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.7802e34c3ecc8a83265a.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/post_identification_sync.968f0a1bbd6d33eb9c36.js?cb\u003D2\u0022]}, \u0022event_adapter\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.9dc7f9d71a901f928a40.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/event_adapter.f4a04fcdb8e205893e28.js?cb\u003D2\u0022]}, \u0022telemetry\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.9dc7f9d71a901f928a40.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.7802e34c3ecc8a83265a.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms~client_identity~telemetry~onsite\u002Dtriggering\u002Dv2~.84f06bbcdc5310b095cd.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/telemetry.5f4af760c1426f838ca5.js?cb\u003D2\u0022]}}" : "{\u0022static\u0022: {\u0022js\u0022: [\u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/fender_analytics.34b377a408e400ed6b16.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/static.25b584b8b696b4616951.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~atlas~product_recommendations~telemetry~.d88027b4f2fa8f473cf4.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.162f921135c73a34a2b0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.1c236a668ecd9408a07b.js?cb\u003D2\u0022]}, \u0022signup_forms\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.162f921135c73a34a2b0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.1c236a668ecd9408a07b.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~atlas~product_recommendations~telemetry~.d88027b4f2fa8f473cf4.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms~client_identity~telemetry~onsite\u002Dtriggering\u002Dv2~.d554019de53dc2dd86b4.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms~reviews~atlas~product_recommendations.cb17e1c10db346b210dc.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms.a899b049d575de74ade1.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/default~in_app_forms~signup_forms.68abc7acfd9fc34063f5.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/signup_forms.eeaff27e8d29d56294ff.js?cb\u003D2\u0022]}, \u0022post_identification_sync\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.162f921135c73a34a2b0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.1c236a668ecd9408a07b.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~atlas~product_recommendations~telemetry~.d88027b4f2fa8f473cf4.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/post_identification_sync.0fece2dec19309a5894f.js?cb\u003D2\u0022]}, \u0022event_adapter\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.162f921135c73a34a2b0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.1c236a668ecd9408a07b.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/event_adapter.03b556474866ad280100.js?cb\u003D2\u0022]}, \u0022telemetry\u0022: {\u0022js\u0022: [\u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/runtime.162f921135c73a34a2b0.js?cb\u003D2\u0022, \u0022/static.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/sharedUtils.1c236a668ecd9408a07b.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~telemetry~customerHubRoot~contentBlocks~embeddedIntegrationBlocks~favorites~faq~.94f857182c5ddf891ee0.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~static~in_app_forms~signup_forms~post_identification_sync~web_personalization~client_identity~server_side_cookies~reviews~atlas~product_recommendations~telemetry~.d88027b4f2fa8f473cf4.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/vendors~in_app_forms~signup_forms~client_identity~telemetry~onsite\u002Dtriggering\u002Dv2~.d554019de53dc2dd86b4.js?cb\u003D2\u0022, \u0022https://static\u002Dtracking.klaviyo.com/onsite/js/build\u002Dpreview/commit\u002D0123e15d7c49372fc1ce26d674f9819704183a84/telemetry.629d41af01d524ff15c5.js?cb\u003D2\u0022]}}"),
                S = p,
                g = S.loadedCss,
                j = S.loadedModules;
            for (f in h)
                if (h.hasOwnProperty(f)) {
                    var M = h[f];
                    M.js.forEach((function(e) {
                        var o = J(e);
                        o && !j[o] && (O(e), j[o] = (new Date).toISOString())
                    }));
                    var k = M.css;
                    k && !g[k] && (_ = k, w = void 0, (w = m.createElement("link")).rel = "stylesheet", w.href = _, y.appendChild(w), g[k] = (new Date).toISOString())
                }
        } else console.warn("Already loaded for account ".concat(p.companyId, ". Skipping account ").concat(t, "."))
    } else {
        console.warn("Not loading ".concat(document.currentScript.src, " for ").concat(t));
        try {
            logFailedKlaviyoJsLoad(document.currentScript.src, t, a)
        } catch (e) {
            console.warn("Error logging klaviyo.js company mismatch")
        }
    }

    function O(e) {
        if (!u[e]) {
            var o = m.createElement("script");
            o.type = "text/javascript", o.async = !0, o.src = e, o.crossOrigin = "anonymous", y.appendChild(o), u[e] = !0
        }
    }

    function J(e) {
        try {
            var o, t = null !== (o = e.split("?")[0]) && void 0 !== o ? o : e;
            return new URL(t).pathname
        } catch (o) {
            var n;
            return null !== (n = e.split("?")[0]) && void 0 !== n ? n : e
        }
    }
}();
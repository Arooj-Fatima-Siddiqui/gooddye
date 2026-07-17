"use strict";
(globalThis.webpackJsonpConsentmo = globalThis.webpackJsonpConsentmo || []).push([
    [653], {
        8653(e, o, t) {
            t.r(o), t.d(o, {
                default () {
                    return n
                }
            });
            const n = () => {
                window.addEventListener("click", (e => {
                    let o = e.composedPath && e.composedPath().length > 0 ? e.composedPath()[0] : e.target;
                    o && "string" == typeof o.className && o.className.indexOf("isense-cc-submit-consent") >= 0 && ("function" == typeof checkConsentForGA && setTimeout((() => {
                        checkConsentForGA()
                    }), 100), "function" == typeof checkConsentForGAF && setTimeout((() => {
                        checkConsentForGAF()
                    }), 100), "function" == typeof checkConsentForGADS && setTimeout((() => {
                        checkConsentForGADS()
                    }), 100), "function" == typeof checkConsentForGTM && setTimeout((() => {
                        checkConsentForGTM()
                    }), 100), "function" == typeof checkConsentForFBPX && setTimeout((() => {
                        checkConsentForFBPX()
                    }), 100), "function" == typeof checkGDPRGCM && setTimeout((() => {
                        checkGDPRGCM()
                    }), 100))
                }))
            }
        }
    }
]);
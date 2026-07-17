(function() {
    var preconnectOrigins = ["/cdn.shopify.com", "https://extensions.shopifycdn.com"];
    var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.C7jITNoQ.js", "/cdn/shopifycloud/checkout-web/assets/c1/app.Bunf5waW.js", "/cdn/shopifycloud/checkout-web/assets/c1/esnext-vendor.dTJv03I8.js", "/cdn/shopifycloud/checkout-web/assets/c1/context-browser.BRI8SySQ.js", "/cdn/shopifycloud/checkout-web/assets/c1/UnauthenticatedErrorModalPayload.BCKN6Wxk.js", "/cdn/shopifycloud/checkout-web/assets/c1/addresses-mailing-address.DCd8Y1Hg.js", "/cdn/shopifycloud/checkout-web/assets/c1/payment-methods-filterAvailableMethods.BvEFpkpF.js", "/cdn/shopifycloud/checkout-web/assets/c1/shop-pay-normalizeBuyerDetails.B4SoOtXi.js", "/cdn/shopifycloud/checkout-web/assets/c1/utils-shopId.LQCHYbO8.js", "/cdn/shopifycloud/checkout-web/assets/c1/graphql-UserPrivacySettingsSetMutation.BFrjVz7M.js", "/cdn/shopifycloud/checkout-web/assets/c1/extensions-rpc.BJ1b-ZGZ.js", "/cdn/shopifycloud/checkout-web/assets/c1/graphql-PaymentSessionMutation.B3sdn7ys.js", "/cdn/shopifycloud/checkout-web/assets/c1/shop-pay-ProgressIntercepts.DjQEsZN0.js", "/cdn/shopifycloud/checkout-web/assets/c1/hydrate.CmQoX0yJ.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayCheckoutGqlVersion.ByUPfuVi.js", "/cdn/shopifycloud/checkout-web/assets/c1/locale-en.o7Ib-t-E.js", "/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.8_hUjZ6y.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useWalletsTimeout.BXwRPvK-.js", "/cdn/shopifycloud/checkout-web/assets/c1/Monorail-monorailMetric-wallets.BwuvPg3S.js", "/cdn/shopifycloud/checkout-web/assets/c1/remember-me-hooks.h_i-gidq.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUnauthenticatedErrorModal.BklRDXc_.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useHasOrdersFromMultipleShops.CzM-4QcS.js", "/cdn/shopifycloud/checkout-web/assets/c1/OffsitePaymentFailed.pwiNZ3v9.js", "/cdn/shopifycloud/checkout-web/assets/c1/NoAddressLocationFullDetour.DQYt5pK1.js", "/cdn/shopifycloud/checkout-web/assets/c1/components-DeliveryTransition.D8ZVM9Nr.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useEcpSpiDebugLog.BvmhQQ5W.js", "/cdn/shopifycloud/checkout-web/assets/c1/ChangeCompanyLocationLink.DLHG3Per.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useStableHostMethodsReferences.Deuvv2ep.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useSandboxTelemetry.S63li9mI.js", "/cdn/shopifycloud/checkout-web/assets/c1/BillingAddressForm.DKUG9deG.js", "/cdn/shopifycloud/checkout-web/assets/c1/PhoneField.DosKXiAP.js", "/cdn/shopifycloud/checkout-web/assets/c1/images-flag-icon.C_eXYJRt.js", "/cdn/shopifycloud/checkout-web/assets/c1/ImpressionEventCapture.B-p45Lgd.js", "/cdn/shopifycloud/checkout-web/assets/c1/EmptyState.CppkcYHU.js", "/cdn/shopifycloud/checkout-web/assets/c1/Choice.lyt5u2cy.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-usePostPurchase.Bis8sJVI.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useCanChangeCompanyLocation.DYb_CkhX.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useForceShopPayUrl.fKfwJvNs.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShopPayLogo.BgE-esX-.js", "/cdn/shopifycloud/checkout-web/assets/c1/AutocompleteField-hooks.kQ_Shjem.js", "/cdn/shopifycloud/checkout-web/assets/c1/PendingShipping.DvBZSL8d.js", "/cdn/shopifycloud/checkout-web/assets/c1/StoreCreditRedemption-StoreCreditRedemptionErrorBanner.CK8czEw0.js", "/cdn/shopifycloud/checkout-web/assets/c1/PaymentIcon.6WZOLhbv.js", "/cdn/shopifycloud/checkout-web/assets/c1/shop-cash-context.DZmYQlnk.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useGeneralPaymentErrorMessage.QmeCRupR.js", "/cdn/shopifycloud/checkout-web/assets/c1/PaymentLine.DUUurbCy.js", "/cdn/shopifycloud/checkout-web/assets/c1/useShopPayButtonClassName.JE9S9JS2.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayProgressIntercepts.QCHGXx1H.js", "/cdn/shopifycloud/checkout-web/assets/c1/billing-address-hooks.ugf63LzU.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShowShopPayOptin.DzgY3EhZ.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUpdateCheckoutAddress.by4MsTpv.js", "/cdn/shopifycloud/checkout-web/assets/c1/Section.B4w8K7k6.js", "/cdn/shopifycloud/checkout-web/assets/c1/useShopPaySessionTokenStorage.CuoF3UTK.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useOnePageFormSubmit.C9RW_Dlz.js", "/cdn/shopifycloud/checkout-web/assets/c1/captcha-hooks.kzn3zJnW.js", "/cdn/shopifycloud/checkout-web/assets/c1/utilities-shop-pay-alternative-payment-flow.JH5yQw2Q.js", "/cdn/shopifycloud/checkout-web/assets/c1/shop-cash-monorail.DLrL_XcO.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-useAvailableShopPromotionDiscount.SMVGPd-2.js", "/cdn/shopifycloud/checkout-web/assets/c1/BillingAddressSelector.CyYZVqWC.js", "/cdn/shopifycloud/checkout-web/assets/c1/PaymentErrorBanner.BcMFJ0hW.js", "/cdn/shopifycloud/checkout-web/assets/c1/Switch.18o95FF2.js", "/cdn/shopifycloud/checkout-web/assets/c1/shipping-rates-progressiveShippingRatesLoading.UTpB4jek.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.sw9XHx6L.js", "/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.8U0Sx4s1.js", "/cdn/shopifycloud/checkout-web/assets/c1/extension-targets-shipping-options.D6fRLWR6.js", "/cdn/shopifycloud/checkout-web/assets/c1/EstimatedDeliveryContent.CTd5L4x1.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShippingMethodRateLabel.BQnTB4z8.js", "/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.BS2-Af6y.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShippingMethodSelector.Dw7ikxo-.js", "/cdn/shopifycloud/checkout-web/assets/c1/TextArea.ahcFxoNS.js", "/cdn/shopifycloud/checkout-web/assets/c1/SubscriptionPriceBreakdown.BkjjcuBV.js", "/cdn/shopifycloud/checkout-web/assets/c1/hooks-usePaypalRowEffects.BMWyPmg0.js", "/cdn/shopifycloud/checkout-web/assets/c1/Middot.BxLKGdJI.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShippingGroupsSummaryLine.CpssblfK.js", "/cdn/shopifycloud/checkout-web/assets/c1/StockProblems-StockProblemsLineItemList.Sk6jzvwG.js", "/cdn/shopifycloud/checkout-web/assets/c1/utilities-publishMessage.BWUfkXmi.js", "/cdn/shopifycloud/checkout-web/assets/c1/component-RuntimeExtension.DwVCojPx.js", "/cdn/shopifycloud/checkout-web/assets/c1/AnnouncementRuntimeExtensions.wI6YUAhY.js", "/cdn/shopifycloud/checkout-web/assets/c1/QRCode.dVyus05s.js", "/cdn/shopifycloud/checkout-web/assets/c1/utilities-dates.CRC1Oo0z.js", "/cdn/shopifycloud/checkout-web/assets/c1/NumberField.WCvh9xVH.js", "/cdn/shopifycloud/checkout-web/assets/c1/extensions-remote-dom.D3NLhKui.js", "/cdn/shopifycloud/checkout-web/assets/c1/utilities-use-extension-skeletons.D_BVglEM.js", "/cdn/shopifycloud/checkout-web/assets/c1/ExtensionsInner.gIk76sxw.js", "/cdn/shopifycloud/checkout-web/assets/c1/adapter-host.DVJQFFpG.js", "/cdn/shopifycloud/checkout-web/assets/c1/sandbox.BNMWqM3S.worker.js", "/cdn/shopifycloud/checkout-web/assets/c1/sandbox-2025-07.BU1xQJiP.worker.js", "https://extensions.shopifycdn.com/shopifycloud/checkout-web/assets/c1/polyfills-entry-modern.oWckgtZS.worker.js"];
    var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.CMvjny27.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/UnauthenticatedErrorModalPayload.PQOzdEj1.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/getNormalizedPaymentMethodName.BwqaeoTd.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.RWWzwUS2.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/DeliveryTransition.BbEi6fhy.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/StoreCreditRedemptionErrorBanner.DlkKDmBG.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/useShopPaySessionTokenStorage.CqVkJv9Z.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/useOnePageFormSubmit.RkI_m_c8.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/useShopPayProgressIntercepts.CIy8uDiZ.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/Choice.HiYlaz_E.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/EmptyState.BEvzDDvy.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/ChangeCompanyLocationLink.uqpm88mq.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/Section.CU18S7Ap.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/PaymentLine.7870thps.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/Switch.Dq_6Ius6.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/PaymentIcon.CLVwzp6i.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/progressiveShippingRatesLoading.LcqrKXE1.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/useShopPayButtonClassName.BrcQzLuH.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/BillingAddressForm.BdwN7V1K.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/PhoneField.DN6CUyst.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/Middot.D7Ujmshx.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/EstimatedDeliveryContent.CGkrPwWj.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/hooks.CuS5ve3d.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/usePostPurchase.uv-X4L1-.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/NoAddressLocationFullDetour.CpFaJIpx.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/useSandboxTelemetry.CnR7qNLY.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/ShippingMethodSelector.B0hio2RO.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/SubscriptionPriceBreakdown.vTcdVGq4.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.D6OuIVjc.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/RuntimeExtension.DWkDBM73.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/AnnouncementRuntimeExtensions.D-e_Kz0B.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/QRCode.BZ_m5G5a.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/NumberField.CRpcZnVJ.css"];
    var fontPreconnectUrls = [];
    var fontPrefetchUrls = [];
    var imgPrefetchUrls = ["/cdn.shopify.com/s/files/1/0590/4957/4536/files/GDY-Logo_x320.jpg?v=1658764332"];

    function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
    }

    function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
            var res = resources[index++];
            if (res) preconnect(res, next);
        })();
    }

    function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
            link.rel = 'prefetch';
            link.fetchPriority = 'low';
            link.as = as;
            if (as === 'font') link.type = 'font/woff2';
            link.href = url;
            link.crossOrigin = '';
            link.onload = link.onerror = callback;
            document.head.appendChild(link);
        } else {
            var xhr = new XMLHttpRequest();
            xhr.open('GET', url, true);
            xhr.onloadend = callback;
            xhr.send();
        }
    }

    function prefetchAssets() {
        var resources = [].concat(
            scripts.map(function(url) {
                return [url, 'script'];
            }),
            styles.map(function(url) {
                return [url, 'style'];
            }),
            fontPrefetchUrls.map(function(url) {
                return [url, 'font'];
            }),
            imgPrefetchUrls.map(function(url) {
                return [url, 'image'];
            })
        );
        var index = 0;

        function run() {
            var res = resources[index++];
            if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
    }

    function onLoaded() {
        try {
            if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
                preconnectAssets();
                prefetchAssets();
            }
        } catch (e) {}
    }

    if (document.readyState === 'complete') {
        onLoaded();
    } else {
        addEventListener('load', onLoaded);
    }
})();
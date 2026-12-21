export const trackEvent = (eventName, data = {}) => {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", eventName, data);
  } else {
    console.warn(`Meta Pixel (fbq) not found. Event ${eventName} was not tracked.`);
  }
};

/**
 * Push UAE-scoped analytics events to GTM dataLayer once per action.
 * Never pass PII (name, email, phone, TRN) in params.
 */
export const trackUaeEvent = (eventName, params = {}) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    market: "AE",
    currency: "AED",
    ...params,
  });
};

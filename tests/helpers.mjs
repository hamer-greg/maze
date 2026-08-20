// Shared helpers for the maze repo TestDriver tests.
//
// The repo is a set of static HTML/JS pages with no deployed production
// environment. The tests serve the repo's files and expose them over a public
// tunnel URL. When that URL is a localtunnel URL, the first navigation to a
// page shows a one-time interstitial asking for the tunnel endpoint IP
// (provided via TUNNEL_PASSWORD). clearTunnelInterstitial() dismisses it so the
// test lands on the real page. When APP_URL is a direct host (e.g. GitHub
// Pages), there is no interstitial and the helper is a no-op.

export const APP_URL =
  process.env.APP_URL || "https://fresh-poets-run.loca.lt";
export const TUNNEL_PASSWORD = process.env.TUNNEL_PASSWORD || "";

export async function clearTunnelInterstitial(testdriver) {
  const input = await testdriver.find(
    "the endpoint IP address text input field on the localtunnel warning page",
    { timeout: 5000 },
  );
  if (input.found() && TUNNEL_PASSWORD) {
    await input.click();
    await testdriver.type(TUNNEL_PASSWORD);
    await testdriver
      .find('the "Click to Continue" submit button on the localtunnel page')
      .click();
    await testdriver.wait(3000);
  }
}

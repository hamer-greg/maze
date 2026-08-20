import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";
import { APP_URL, clearTunnelInterstitial } from "./helpers.mjs";

describe("Wordle Candidates page", () => {
  it("ranks candidate words after clicking Rank the candidates", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: `${APP_URL}/wordle.html` });
    await clearTunnelInterstitial(testdriver);

    // Enter a few valid five-letter candidate words.
    await testdriver
      .find(
        "the large textarea input on the left side of the Wordle Candidates page",
      )
      .click();
    await testdriver.type("crane\nslate\ntrace\nadieu\naudio");

    // Rank them.
    await testdriver.find('the "Rank the candidates" submit button').click();
    await testdriver.wait(2000);

    const result = await testdriver.assert(
      'After ranking, the page shows a "Letter Counts" section and a "Candidate Words" section listing the five entered words with numeric scores',
    );
    expect(result).toBeTruthy();
  });
});

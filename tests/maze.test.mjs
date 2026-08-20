import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";
import { APP_URL, clearTunnelInterstitial } from "./helpers.mjs";

describe("Maze page", () => {
  it("renders the maze grid on load", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: `${APP_URL}/maze.html` });
    await clearTunnelInterstitial(testdriver);

    const result = await testdriver.assert(
      'The page displays a heading with the text "Maze" and a rendered grid/maze table below it',
    );
    expect(result).toBeTruthy();
  });
});

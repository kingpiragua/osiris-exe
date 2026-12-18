const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
(async () => {
  const base = "http://127.0.0.1:4174/osiris-exe";
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage({viewport:{width:1080,height:900},reducedMotion:"reduce"});
  try {
    await page.goto(base+"/archive/001/",{waitUntil:"domcontentloaded"});
    const meter=page.getByRole("meter",{name:"Signal quality"});
    await meter.waitFor({state:"visible",timeout:60000});
    await page.waitForFunction(()=>document.querySelector('[role="meter"][aria-label="Signal quality"]')?.getAttribute("aria-valuenow")==="87",null,{timeout:20000});
    assert.match(await meter.textContent(),/87%/);
    await page.getByText(/PRESS ENTER TO BEGIN MEMORY PLAYBACK/).waitFor({state:"visible",timeout:60000});
    await page.screenshot({path:"archive-readout-proof.png",fullPage:true});
    await page.keyboard.press("Escape");
    await page.waitForURL(/\/archive\/$/,{timeout:15000});
    await page.getByRole("heading",{name:"ARCHIVE TERMINAL"}).waitFor({timeout:15000});
    console.log("Fragment 001: semantic signal meter reached 87%, recovery prompt appeared, Escape returned to archive.");
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});

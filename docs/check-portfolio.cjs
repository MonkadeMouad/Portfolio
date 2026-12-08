const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' }),
    root = 'http://127.0.0.1:4173',
    errors = []
  for (const width of [390, 1440, 320, 768, 1024, 1920]) {
    const p = await browser.newPage({
      viewport: { width, height: width < 500 ? 844 : 960 },
      reducedMotion: 'reduce',
    })
    p.setDefaultTimeout(4500)
    p.on('pageerror', (e) => errors.push(String(e)))
    p.on('console', (m) => {
      if (['warning', 'error'].includes(m.type())) errors.push(m.text())
    })
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    async function check() {
      await p.waitForSelector('h1')
      const result = await p.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = 'eager'
            return img.decode()
          }),
        )
        return [
          document.documentElement.scrollWidth,
          document.documentElement.lang,
          document.querySelector('link[rel=canonical]')?.href,
          document.querySelectorAll('h1').length,
          getComputedStyle(document.documentElement).scrollBehavior,
        ]
      })
      assert.deepEqual(result, [
        width,
        p.url().includes('/fr/') ? 'fr' : 'en',
        p.url().split('#')[0].replace(root, 'https://mouad-monkade.vercel.app'),
        1,
        'auto',
      ])
    }
    async function axe() {
      await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
      const issues = await p.evaluate(async () =>
        (await axe.run()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => n.target),
        ]),
      )
      if (issues.length) errors.push([width, p.url(), issues])
    }
    await p.goto(root)
    await check()
    assert(await p.locator('picture').count())
    await p.keyboard.press('Tab')
    assert(
      await p.locator('.skip').evaluate((e) => e === document.activeElement),
    )
    await p.keyboard.press('Enter')
    assert(
      await p.locator('main').evaluate((e) => e === document.activeElement),
    )
    if ([390, 768, 1440].includes(width)) {
      await p.screenshot({
        fullPage: true,
        path: 'docs/v3/after-home-' + width + '.png',
      })
      if (width !== 768) await axe()
    }
    if (width <= 768) {
      await p.click('.hamburger')
      await p.keyboard.press('Tab')
      await p.keyboard.press('Escape')
      assert(
        await p
          .locator('.hamburger')
          .evaluate((e) => e === document.activeElement),
      )
      await p.click('.hamburger')
    }
    await p.click('nav a[href$="#projects"]')
    await p.waitForSelector('nav a[href$="#projects"][aria-current]', {
      state: 'attached',
    })
    for (const [i, n] of [
      [1, 2],
      [2, 2],
      [0, 3],
    ]) {
      await p.locator('.filters button').nth(i).click()
      assert.equal(await p.locator('.feature').count(), n)
    }
    await p.locator('.techRow button').last().click()
    assert.equal(await p.locator('.techProof h3').innerText(), 'Git')
    await p.click('.talk')
    await p.waitForURL('**/#contact')
    await p.click('.primary')
    await p.waitForURL('**/#projects')
    await p.click('.hero summary')
    assert.equal(await p.locator('details[open] a[href^="mailto:"]').count(), 2)
    await p.keyboard.press('Escape')
    assert.equal(await p.locator('details[open]').count(), 0)
    await p.click('.switches button:last-child')
    await p.click('.switches button:first-child')
    await p.waitForURL('**/fr/**')
    await check()
    assert.equal(await p.getAttribute('html', 'data-theme'), 'light')
    await p.goto(root)
    await p.waitForURL('**/fr/')
    await check()
    if ([390, 1440].includes(width)) {
      await axe()
      await p.screenshot({path: 'docs/v3/fr-light-' + width + '.png'})
    }
    await p.click('.switches button:first-child')
    await p.waitForURL(root + '/#home')
    await p.click('.switches button:last-child')
    for (const lang of ['/', '/fr/']) {
      await p.goto(root + lang)
      await p.waitForSelector('nav', { state: 'attached' })
      assert(
        await p.evaluate(() =>
          Array.from(document.links)
            .filter((a) => a.hash)
            .every((a) => document.getElementById(a.hash.slice(1))),
        ),
      )
      for (let i = 0; i < 3; i++) {
        await p.locator('.featureArt').nth(i).click()
        await p.waitForSelector('.casePage')
        await check()
        assert.equal(await p.locator('.chapters section').count(), 8)
        if ([390,1440].includes(width) && lang === '/') {
          const id=new URL(p.url()).pathname.split('/')[2]
          await p.screenshot({fullPage:true,path:'docs/v3/after-'+id+'-'+width+'.png'})
          await p.reload()
          await check()
          await axe()
          if(width===390) await p.selectOption('aside select','architecture')
          else await p.click('aside a[href="#architecture"]')
          await p.waitForURL('**/#architecture')
        }
        const buttons=p.locator('.diagram button')
        await buttons.last().focus()
        await p.keyboard.press('Enter')
        assert.equal(await buttons.last().getAttribute('aria-pressed'),'true')
        for(const button of await p.locator('#media button').all()){
          await button.click()
          assert.equal(await button.getAttribute('aria-pressed'),'true')
          await p.evaluate(()=>Promise.all([...document.querySelectorAll('#media img')].map(img=>img.decode())))
        }
        assert.equal(await p.locator('.chapters a[href^="mailto:"]').count(),1)
        assert.equal(await p.locator('.chapters .studyLinks a[href*="/work/"]').count(),1)
        await p.locator('.back').first().click()
        await p.waitForSelector('.features')
      }
    }
    console.log(width, 'ok')
    await p.close()
  }
  console.log(JSON.stringify(errors))
  await browser.close()
  assert.equal(errors.length, 0)
})().catch((e) => {
  console.error(e)
  process.exit(1)
})

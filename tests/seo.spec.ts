import {test,expect} from '@playwright/test';
import {projects} from '../src/content/portfolio';
for(const path of ['/','/resume/','/world/',...projects.map(p=>`/projects/${p.slug}/`)]) {
 test(`search and share metadata: ${path}`,async({page})=>{
  await page.goto(path);
  const title=await page.title();
  const description=await page.locator('meta[name="description"]').getAttribute('content');
  expect(title).toContain('Pedro Silva');expect(description!.length).toBeGreaterThan(40);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content',title);
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content',title);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content',description!);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content',`https://pedroalsilva.github.io${path}`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',`https://pedroalsilva.github.io${path}`);
  if(path==='/'||path.startsWith('/projects/')){
   const data=JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
   expect(data['@context']).toBe('https://schema.org');
   if(path==='/')expect(data['@graph'].find((n:Record<string,unknown>)=>n['@type']==='Person').name).toBe('Pedro Silva');
   else expect(data.name).toBe(await page.locator('h1').innerText());
  }
 });
}

test('all case studies are discoverable without JavaScript', async ({ browser }) => {
 const context = await browser.newContext({ javaScriptEnabled: false });
 try {
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100/');
  for (const project of projects) {
   const link = page.locator(`#work a[href="/projects/${project.slug}/"]`);
   await expect(link).toBeVisible();
   await expect(link).toContainText(project.title);
  }
  await page.locator('#work a[href="/projects/fitz/"]').click();
  await expect(page.locator('h1')).toHaveText('FITZ Training Platform');
  for (const project of projects.filter(p => p.slug !== 'fitz')) {
   await expect(page.locator(`.case-next a[href="/projects/${project.slug}/"]`)).toBeVisible();
  }
 } finally { await context.close(); }
});

test('sitemap has exactly the canonical routes and robots allows crawling', async ({ request }) => {
 const response = await request.get('/sitemap.xml');
 expect(response.status()).toBe(200);
 expect(response.headers()['content-type']).toContain('xml');
 const xml = await response.text();
 expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
 const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
 const expected = ['/', '/world/', '/resume/', ...projects.map(p => `/projects/${p.slug}/`)].map(p => `https://pedroalsilva.github.io${p}`);
 expect(urls.sort()).toEqual(expected.sort());
 const robots = await (await request.get('/robots.txt')).text();
 expect(robots).toContain('Allow: /');
 expect(robots).not.toContain('Disallow: /');
 expect(robots).toContain('Sitemap: https://pedroalsilva.github.io/sitemap.xml');
 for (const project of projects) {
  const response = await request.get(`/projects/${project.slug}/`);
  expect(response.status()).toBe(200);
  expect(response.headers()['x-robots-tag'] || '').not.toContain('noindex');
 }
});

for (const project of projects) {
 test(`specific project metadata and hierarchy: ${project.slug}`, async ({page}) => {
  await page.goto(`/projects/${project.slug}/`);
  await expect(page).toHaveTitle(`${project.seo!.title} | Pedro Silva`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', project.seo!.description);
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data.breadcrumb.itemListElement.map((item:{item:string}) => item.item)).toEqual([
   'https://pedroalsilva.github.io/', `https://pedroalsilva.github.io/projects/${project.slug}/`,
  ]);
 });
}


test('conventional favicon is available as a real ICO', async ({ request }) => {
 const response = await request.get('/favicon.ico');
 expect(response.status()).toBe(200);
 const data = await response.body();
 expect([...data.subarray(0, 6)]).toEqual([0, 0, 1, 0, 1, 0]);
 expect(data.length).toBeGreaterThan(100);
});

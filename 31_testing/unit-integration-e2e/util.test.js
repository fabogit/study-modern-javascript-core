const puppeteer = require('puppeteer');
const path = require('path');
const { generateText, checkAndGenerate } = require('./util');

test('should output name and age', () => {
  const text = generateText('name', 42);
  expect(text).toBe('name (42 years old)');
});

test('should generate a valid text output', () => {
  const text = checkAndGenerate('name', 42);
  expect(text).toBe('name (42 years old)');
});

test('should create an element with text and correct class', async () => {

  const filePath = path.join(__dirname, 'index.html');

  const browser = await puppeteer.launch({
    headless: false,
    slowMo: 80,
    args: ['--window-size=1920,1080']
  });
  const page = await browser.newPage();
  await page.goto(
    `file://${filePath}`
  );
  await page.click('input#name');
  await page.type('input#name', 'name');
  await page.click('input#age');
  await page.type('input#age', '42');
  await page.click('#btnAddUser');
  const finalText = await page.$eval('.user-item', el => el.textContent);
  expect(finalText).toBe('name (42 years old)');
}, 10000);

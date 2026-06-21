# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order.spec.ts >> Order and Authentication Section Testing >> Place Order: Login before Checkout
- Location: tests\order.spec.ts:196:11

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 120000ms exceeded.
Call log:
  - waiting for locator('.nav.navbar-nav> li:nth-child(10)')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Signup / Login" [ref=e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link " Test Cases" [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link " API Testing" [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link " Video Tutorials" [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link " Contact us" [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e38]:
    - generic [ref=e39]:
      - generic [ref=e41]:
        - heading "Login to your account" [level=2] [ref=e42]
        - generic [ref=e43]:
          - textbox "Email Address" [ref=e44]: arif123@example.com
          - textbox "Password" [ref=e45]: password123
          - paragraph [ref=e46]: Your email or password is incorrect!
          - button "Login" [ref=e47] [cursor=pointer]
      - heading "OR" [level=2] [ref=e49]
      - generic [ref=e51]:
        - heading "New User Signup!" [level=2] [ref=e52]
        - generic [ref=e53]:
          - textbox "Name" [ref=e54]
          - textbox "Email Address" [ref=e55]
          - button "Signup" [ref=e56] [cursor=pointer]
    - insertion [ref=e58]:
      - iframe [ref=e60]:
        
  - contentinfo [ref=e61]:
    - generic [ref=e66]:
      - heading "Subscription" [level=2] [ref=e67]
      - generic [ref=e68]:
        - textbox "Your email address" [ref=e69]
        - button "" [ref=e70] [cursor=pointer]:
          - generic [ref=e71]: 
        - paragraph [ref=e72]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e76]: Copyright © 2021 All rights reserved
  - text: 
  - generic:
    - insertion:
      - generic:
        - iframe
```

# Test source

```ts
  1   | import { expect, Page, Locator  } from "@playwright/test";
  2   | //import { allure } from "allure-playwright";
  3   | import logger from "./logger"; // Import Winston Logger
  4   | 
  5   | export class Utils {
  6   |   private page: Page;
  7   | 
  8   |   constructor(page: Page) {
  9   |     this.page = page;
  10  |   }
  11  | 
  12  |   async navigateTo(url: string): Promise<void> {
  13  |   try {  
  14  |         await expect(async () => {
  15  |         await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  16  |       }).toPass();
  17  |         console.log(`Navigated to: ${url}`);
  18  |       }catch (error) {
  19  |         const errorMsg = `Failed to navigate to ${url}`;
  20  |         throw new Error(errorMsg);
  21  | 
  22  |       }
  23  |     }
  24  | 
  25  | async verifyUrl(
  26  |   expected: string,
  27  |   type: 'exact' | 'contains' | 'startsWith' | 'endsWith' = 'exact',
  28  |   timeout: number = 5000,
  29  |   message?: string
  30  | ): Promise<void> {
  31  |   try {
  32  |     console.log(message ?? `Verify URL [${type}]: "${expected}"`);
  33  | 
  34  |     switch (type) {
  35  |       case 'exact':
  36  |         await expect(this.page).toHaveURL(expected, { timeout });
  37  |         break;
  38  |       case 'contains':
  39  |         await expect(this.page).toHaveURL(new RegExp(expected), { timeout });
  40  |         break;
  41  |       case 'startsWith':
  42  |         await expect(this.page).toHaveURL(new RegExp(`^${expected}`), { timeout });
  43  |         break;
  44  |       case 'endsWith':
  45  |         await expect(this.page).toHaveURL(new RegExp(`${expected}$`), { timeout });
  46  |         break;
  47  |       default:
  48  |         throw new Error(`Unknown type: "${type}"`);
  49  |     }
  50  | 
  51  |     const actual = this.page.url();
  52  |     console.log(` Passed - actual: "${actual}" | expected: "${expected}" | type: ${type}`);
  53  | 
  54  |   } catch (error) {
  55  |     const actual = this.page.url();
  56  |     const errorMsg = ` Failed - actual: "${actual}" | expected: "${expected}" | type: ${type}`;
  57  |     console.log(errorMsg);
  58  |     throw error;
  59  |   }
  60  | }
  61  | 
  62  | async waitFor(ms: number, message?: string): Promise<void> {
  63  |   console.log(message ?? ` Waiting for ${ms}ms...`);
  64  |   await this.page.waitForTimeout(ms);
  65  |   console.log(` Wait complete: ${ms}ms`);
  66  | }
  67  | 
  68  | async verifyText(
  69  |   locator: string,
  70  |   expected: string,
  71  |   type: 'exact' | 'contains' | 'startsWith' | 'endsWith' = 'exact',
  72  |   message?: string
  73  | ): Promise<void> {
  74  |   try {
  75  | 
> 76  |     const actual = await this.page.locator(locator).innerText();
      |                                                     ^ Error: locator.innerText: Test timeout of 120000ms exceeded.
  77  |     console.log(message ?? `Verify text [${type}]: "${expected}"`);
  78  | 
  79  |     switch (type) {
  80  |       case 'exact':
  81  |         expect(actual.trim()).toBe(expected);
  82  |         break;
  83  |       case 'contains':
  84  |         expect(actual.trim()).toContain(expected);
  85  |         break;
  86  |       case 'startsWith':
  87  |         expect(actual.trim()).toMatch(new RegExp(`^${expected}`));
  88  |         break;
  89  |       case 'endsWith':
  90  |         expect(actual.trim()).toMatch(new RegExp(`${expected}$`));
  91  |         break;
  92  |       default:
  93  |         throw new Error(`Unknown type: "${type}"`);
  94  |     }
  95  | 
  96  |     console.log(` Passed - actual: "${actual.trim()}" | expected: "${expected}" | type: ${type}`);
  97  | 
  98  |   } catch (error) {
  99  |     const actual = await this.page.locator(locator).innerText().catch(() => 'Could not extract text');
  100 |     const errorMsg = ` Failed - actual: "${actual.trim()}" | expected: "${expected}" | type: ${type}`;
  101 |     console.log(errorMsg);
  102 |     throw error;
  103 |   }
  104 | }
  105 | 
  106 | async extractText(
  107 |   locator: string,
  108 |   timeout: number = 5000
  109 | ): Promise<string> {
  110 |   try {
  111 |     
  112 |     await this.page.locator(locator).waitFor({ state: 'visible', timeout });
  113 |     const text = await this.page.locator(locator).innerText();
  114 |     console.log(`Extracted text: "${text.trim()}"`);
  115 |     return text.trim();
  116 | 
  117 |   } catch (error) {
  118 |     const errorMsg = `Failed to extract text from element`;
  119 |     console.log(errorMsg);
  120 |     throw error;
  121 |   }
  122 | }
  123 | 
  124 | 
  125 |   async typeText(
  126 |     locator: string,
  127 |     text: string,
  128 |     clear: boolean = true
  129 |   ): Promise<void> {
  130 |     try {
  131 |       await this.page.isVisible(locator);
  132 | 
  133 |       if (clear) {
  134 |         await this.page.locator(locator).clear();
  135 |       }
  136 | 
  137 |       await this.page.locator(locator).fill(text);
  138 |       console.log(`Typed "${text}" into input`);
  139 |     } catch (error) {
  140 |       const errorMsg = `Failed to type "${text}" into input`;
  141 |       console.log(errorMsg);
  142 |       throw new Error(errorMsg);
  143 |     }
  144 |   }
  145 |   
  146 | async clickButton(locator: string, elementName?: string): Promise<void> {
  147 |   const name = elementName ?? 'element';
  148 |   
  149 |   try {
  150 |     await this.page.waitForSelector(locator, { state: 'visible' });
  151 |     
  152 |     const isVisible = await this.page.isVisible(locator);
  153 |     
  154 |     if (!isVisible) {
  155 |       throw new Error(`${name} is not visible, cannot click`);
  156 |     }
  157 | 
  158 |     await this.page.locator(locator).click();
  159 |     console.log(` Clicked on: ${name}`);
  160 | 
  161 |   } catch (error) {
  162 |     const errorMsg = ` Failed to click on: ${name}`;
  163 |     console.log(errorMsg);
  164 |     throw new Error(errorMsg);
  165 |   }
  166 | }
  167 | 
  168 | async selectOption(
  169 |   locator: string,
  170 |   value: string,
  171 |   selectBy: 'value' | 'label' | 'index' = 'label',
  172 |   elementName?: string
  173 | ): Promise<void> {
  174 |   const name = elementName ?? 'dropdown';
  175 | 
  176 |   try {
```
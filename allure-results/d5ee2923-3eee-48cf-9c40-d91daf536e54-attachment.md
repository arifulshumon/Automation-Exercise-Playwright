# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: contactUS.spec.ts >> Menu Testing >> Contact Us Form
- Location: tests\contactUS.spec.ts:13:11

# Error details

```
Error:  Failed to upload file(s) to: file input
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
  - generic [ref=e37]:
    - heading "Contact Us" [level=2] [ref=e41]:
      - text: Contact
      - strong [ref=e42]: Us
    - insertion [ref=e44]
    - generic [ref=e46]:
      - generic [ref=e48]:
        - generic [ref=e49]: "Note: Below contact form is for testing purpose."
        - heading "Get In Touch" [level=2] [ref=e50]
        - generic [ref=e52]:
          - textbox "Name" [ref=e54]: Test User
          - textbox "Email" [ref=e56]: testuser@example.com
          - textbox "Subject" [ref=e58]: Test Subject
          - textbox "Your Message Here" [active] [ref=e60]: This is a test message.
          - button "Choose File" [ref=e62]
          - button "Submit" [ref=e64] [cursor=pointer]
      - generic [ref=e66]:
        - heading "Feedback For Us" [level=2] [ref=e67]
        - generic [ref=e68]:
          - paragraph [ref=e69]: We really appreciate your response to our website.
          - paragraph [ref=e70]:
            - text: Kindly share your feedback with us at
            - link "feedback@automationexercise.com" [ref=e71] [cursor=pointer]:
              - /url: mailto:feedback@automationexercise.com
            - text: .
          - paragraph [ref=e72]: If you have any suggestion areas or improvements, do let us know. We will definitely work on it.
          - paragraph [ref=e73]: Thank you
  - contentinfo [ref=e74]:
    - generic [ref=e79]:
      - heading "Subscription" [level=2] [ref=e80]
      - generic [ref=e81]:
        - textbox "Your email address" [ref=e82]
        - button "" [ref=e83] [cursor=pointer]:
          - generic [ref=e84]: 
        - paragraph [ref=e85]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e89]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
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
  177 |     await this.page.waitForSelector(locator, { state: 'visible' });
  178 | 
  179 |     const isVisible = await this.page.isVisible(locator);
  180 | 
  181 |     if (!isVisible) {
  182 |       throw new Error(`${name} is not visible, cannot select option`);
  183 |     }
  184 | 
  185 |     switch (selectBy) {
  186 |       case 'value':
  187 |         await this.page.locator(locator).selectOption({ value });
  188 |         break;
  189 |       case 'label':
  190 |         await this.page.locator(locator).selectOption({ label: value });
  191 |         break;
  192 |       case 'index':
  193 |         await this.page.locator(locator).selectOption({ index: Number(value) });
  194 |         break;
  195 |       default:
  196 |         throw new Error(`Unknown selectBy type: "${selectBy}"`);
  197 |     }
  198 | 
  199 |     console.log(` Selected option "${value}" by ${selectBy} in: ${name}`);
  200 | 
  201 |   } catch (error) {
  202 |     const errorMsg = ` Failed to select option "${value}" in: ${name}`;
  203 |     console.log(errorMsg);
  204 |     throw new Error(errorMsg);
  205 |   }
  206 | }
  207 | 
  208 | async uploadFile(
  209 |   locator: string,
  210 |   filePath: string | string[],
  211 |   elementName?: string
  212 | ): Promise<void> {
  213 |   const name = elementName ?? 'file input';
  214 | 
  215 |   try {
  216 |     await this.page.waitForSelector(locator, { state: 'attached' });
  217 | 
  218 |     const isVisible = await this.page.isVisible(locator);
  219 | 
  220 |     if (!isVisible) {
  221 |       throw new Error(`${name} is not visible, cannot upload file`);
  222 |     }
  223 | 
  224 |     await this.page.locator(locator).setInputFiles(filePath);
  225 | 
  226 |     const files = Array.isArray(filePath) ? filePath : [filePath];
  227 |     console.log(` Uploaded ${files.length} file(s) to: ${name}`);
  228 |     files.forEach((f, i) => console.log(`   📎 File ${i + 1}: ${f}`));
  229 | 
  230 |   } catch (error) {
  231 |     const errorMsg = ` Failed to upload file(s) to: ${name}`;
  232 |     console.log(errorMsg);
> 233 |     throw new Error(errorMsg);
      |           ^ Error:  Failed to upload file(s) to: file input
  234 |   }
  235 | }
  236 | 
  237 | async isVisible(
  238 |   locator: string,
  239 |   expectedVisible: boolean = true,
  240 |   timeout: number = 5000,
  241 |   elementName?: string
  242 | ): Promise<boolean> {
  243 |   const name = elementName ?? 'element';
  244 | 
  245 |   try {
  246 |     await this.page.waitForSelector(locator, {
  247 |       state: expectedVisible ? 'visible' : 'hidden',
  248 |       timeout,
  249 |     });
  250 | 
  251 |     const visible = await this.page.isVisible(locator);
  252 | 
  253 |     if (expectedVisible && visible) {
  254 |       console.log(` ${name} is visible as expected`);
  255 |     } else if (!expectedVisible && !visible) {
  256 |       console.log(` ${name} is hidden as expected`);
  257 |     } else {
  258 |       throw new Error(` ${name} visibility mismatch | expected: ${expectedVisible} | actual: ${visible}`);
  259 |     }
  260 | 
  261 |     return visible;
  262 | 
  263 |   } catch (error) {
  264 |     const visible = await this.page.isVisible(locator).catch(() => false);
  265 |     const errorMsg = ` Failed visibility check on: ${name} | expected: ${expectedVisible} | actual: ${visible}`;
  266 |     console.log(errorMsg);
  267 |     throw new Error(errorMsg);
  268 |   }
  269 | }
  270 | 
  271 | 
  272 | async getList(
  273 |   locator: string,
  274 |   childLocator: string,
  275 |   elementName?: string,
  276 |   timeout: number = 5000
  277 | ): Promise<string[]> {
  278 |   const name = elementName ?? 'elements';
  279 | 
  280 |   try {
  281 |     await this.page.locator(locator).first().waitFor({ state: 'visible', timeout });
  282 | 
  283 |     const elements = await this.page.locator(`${locator} ${childLocator}`).all();
  284 | 
  285 |     if (elements.length === 0) {
  286 |       console.log(`No elements found for: ${name}`);
  287 |       return [];
  288 |     }
  289 | 
  290 |     const texts = await Promise.all(elements.map(el => el.innerText()));
  291 |     const trimmed = texts.map(t => t.trim()).filter(t => t.length > 0);
  292 | 
  293 |     console.log(` Found ${trimmed.length} ${name}:`);
  294 |     trimmed.forEach((text, i) => console.log(` Item ${i + 1}: "${text}"`));
  295 | 
  296 |     return trimmed;
  297 | 
  298 |   } catch (error) {
  299 |     const errorMsg = ` Failed to get texts from: ${name}`;
  300 |     console.log(errorMsg);
  301 |     throw new Error(errorMsg);
  302 |   }
  303 | }
  304 | 
  305 | async scroll(
  306 |   direction: 'up' | 'down' | 'top' | 'bottom',
  307 |   target?: 'page' | string,
  308 |   amount?: number,
  309 |   elementName?: string
  310 | ): Promise<void> {
  311 |   const name = elementName ?? 'page';
  312 | 
  313 |   try {
  314 |     if (direction === 'top') {
  315 |       await this.page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  316 |       return;
  317 |     }
  318 | 
  319 |     if (direction === 'bottom') {
  320 |       await this.page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
  321 |       return;
  322 |     }
  323 | 
  324 |     if (target && target !== 'page') {
  325 |       await this.page.locator(target).waitFor({ state: 'visible' });
  326 |       await this.page.locator(target).scrollIntoViewIfNeeded();
  327 |       return;
  328 |     }
  329 |     const pixels = amount ?? 500;
  330 |     const scrollAmount = direction === 'down' ? pixels : -pixels;
  331 |     await this.page.evaluate((y) => window.scrollBy({ top: y, behavior: 'smooth' }), scrollAmount);
  332 | 
  333 |   } catch (error) {
```
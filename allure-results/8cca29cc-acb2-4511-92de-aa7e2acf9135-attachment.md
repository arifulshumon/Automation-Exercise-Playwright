# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order.spec.ts >> Order and Authentication Section Testing >> Place Order: Login before Checkout
- Location: tests\order.spec.ts:196:11

# Error details

```
Error: Failed to type "John Doe" into input
```

# Test source

```ts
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
  76  |     const actual = await this.page.locator(locator).innerText();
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
> 142 |       throw new Error(errorMsg);
      |             ^ Error: Failed to type "John Doe" into input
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
  233 |     throw new Error(errorMsg);
  234 |   }
  235 | }
  236 | 
  237 | async isVisible(
  238 |   locator: string,
  239 |   expectedVisible: boolean = true,
  240 |   timeout: number = 5000,
  241 |   elementName?: string
  242 | ): Promise<boolean> {
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order.spec.ts >> Order and Authentication Section Testing >> Place Order: Register before Checkout
- Location: tests\order.spec.ts:109:11

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error:  Failed to select option "04" in: dropdown
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for practice automation" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for practice automation" [ref=e9]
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
    - generic [ref=e41]:
      - heading "Enter Account Information" [level=2] [ref=e42]
      - generic [ref=e43]:
        - generic [ref=e44]:
          - generic [ref=e45]: Title
          - generic [ref=e47]:
            - radio "Mr." [checked] [ref=e49]
            - text: Mr.
          - generic [ref=e51]:
            - radio "Mrs." [ref=e53]
            - text: Mrs.
        - generic [ref=e54]:
          - generic [ref=e55]:
            - text: Name
            - superscript [ref=e56]: "*"
          - textbox "Name *" [ref=e57]: Arif Shumon
        - generic [ref=e58]:
          - generic [ref=e59]:
            - text: Email
            - superscript [ref=e60]: "*"
          - textbox "Email *" [disabled] [ref=e61]: arif1234@example.com
        - generic [ref=e62]:
          - generic [ref=e63]:
            - text: Password
            - superscript [ref=e64]: "*"
          - textbox "Password *" [active] [ref=e65]: password1234
        - generic [ref=e66]:
          - generic [ref=e67]: Date of Birth
          - generic [ref=e68]:
            - combobox [ref=e71]:
              - option "Day" [selected]
              - option "1"
              - option "2"
              - option "3"
              - option "4"
              - option "5"
              - option "6"
              - option "7"
              - option "8"
              - option "9"
              - option "10"
              - option "11"
              - option "12"
              - option "13"
              - option "14"
              - option "15"
              - option "16"
              - option "17"
              - option "18"
              - option "19"
              - option "20"
              - option "21"
              - option "22"
              - option "23"
              - option "24"
              - option "25"
              - option "26"
              - option "27"
              - option "28"
              - option "29"
              - option "30"
              - option "31"
            - combobox [ref=e74]:
              - option "Month" [selected]
              - option "January"
              - option "February"
              - option "March"
              - option "April"
              - option "May"
              - option "June"
              - option "July"
              - option "August"
              - option "September"
              - option "October"
              - option "November"
              - option "December"
            - combobox [ref=e77]:
              - option "Year" [selected]
              - option "2021"
              - option "2020"
              - option "2019"
              - option "2018"
              - option "2017"
              - option "2016"
              - option "2015"
              - option "2014"
              - option "2013"
              - option "2012"
              - option "2011"
              - option "2010"
              - option "2009"
              - option "2008"
              - option "2007"
              - option "2006"
              - option "2005"
              - option "2004"
              - option "2003"
              - option "2002"
              - option "2001"
              - option "2000"
              - option "1999"
              - option "1998"
              - option "1997"
              - option "1996"
              - option "1995"
              - option "1994"
              - option "1993"
              - option "1992"
              - option "1991"
              - option "1990"
              - option "1989"
              - option "1988"
              - option "1987"
              - option "1986"
              - option "1985"
              - option "1984"
              - option "1983"
              - option "1982"
              - option "1981"
              - option "1980"
              - option "1979"
              - option "1978"
              - option "1977"
              - option "1976"
              - option "1975"
              - option "1974"
              - option "1973"
              - option "1972"
              - option "1971"
              - option "1970"
              - option "1969"
              - option "1968"
              - option "1967"
              - option "1966"
              - option "1965"
              - option "1964"
              - option "1963"
              - option "1962"
              - option "1961"
              - option "1960"
              - option "1959"
              - option "1958"
              - option "1957"
              - option "1956"
              - option "1955"
              - option "1954"
              - option "1953"
              - option "1952"
              - option "1951"
              - option "1950"
              - option "1949"
              - option "1948"
              - option "1947"
              - option "1946"
              - option "1945"
              - option "1944"
              - option "1943"
              - option "1942"
              - option "1941"
              - option "1940"
              - option "1939"
              - option "1938"
              - option "1937"
              - option "1936"
              - option "1935"
              - option "1934"
              - option "1933"
              - option "1932"
              - option "1931"
              - option "1930"
              - option "1929"
              - option "1928"
              - option "1927"
              - option "1926"
              - option "1925"
              - option "1924"
              - option "1923"
              - option "1922"
              - option "1921"
              - option "1920"
              - option "1919"
              - option "1918"
              - option "1917"
              - option "1916"
              - option "1915"
              - option "1914"
              - option "1913"
              - option "1912"
              - option "1911"
              - option "1910"
              - option "1909"
              - option "1908"
              - option "1907"
              - option "1906"
              - option "1905"
              - option "1904"
              - option "1903"
              - option "1902"
              - option "1901"
              - option "1900"
        - generic [ref=e78]:
          - checkbox "Sign up for our newsletter!" [ref=e79]
          - text: Sign up for our newsletter!
        - generic [ref=e80]:
          - checkbox "Receive special offers from our partners!" [ref=e81]
          - text: Receive special offers from our partners!
        - heading "Address Information" [level=2] [ref=e82]
        - generic:
          - insertion:
            - generic:
              - iframe
        - paragraph [ref=e83]:
          - generic [ref=e84]:
            - text: First name
            - superscript [ref=e85]: "*"
          - textbox "First name *" [ref=e86]
        - paragraph [ref=e87]:
          - generic [ref=e88]:
            - text: Last name
            - superscript [ref=e89]: "*"
          - textbox "Last name *" [ref=e90]
        - paragraph [ref=e91]:
          - generic [ref=e92]: Company
          - textbox "Company" [ref=e93]
        - paragraph [ref=e94]:
          - generic [ref=e95]:
            - text: Address
            - superscript [ref=e96]: "*"
            - text: (Street address, P.O. Box, Company name, etc.)
          - textbox "Address * (Street address, P.O. Box, Company name, etc.)" [ref=e97]
        - paragraph [ref=e98]:
          - generic [ref=e99]: Address 2
          - textbox "Address 2" [ref=e100]
        - paragraph [ref=e101]:
          - generic [ref=e102]:
            - text: Country
            - superscript [ref=e103]: "*"
          - combobox "Country *" [ref=e104]:
            - option "India" [selected]
            - option "United States"
            - option "Canada"
            - option "Australia"
            - option "Israel"
            - option "New Zealand"
            - option "Singapore"
        - paragraph [ref=e105]:
          - generic [ref=e106]:
            - text: State
            - superscript [ref=e107]: "*"
          - textbox "State *" [ref=e108]
        - paragraph [ref=e109]:
          - generic [ref=e110]:
            - text: City
            - superscript [ref=e111]: "*"
          - textbox "City * Zipcode *" [ref=e112]
        - paragraph [ref=e113]:
          - generic [ref=e114]:
            - text: Zipcode
            - superscript [ref=e115]: "*"
          - textbox [ref=e116]
        - paragraph [ref=e117]:
          - generic [ref=e118]:
            - text: Mobile Number
            - superscript [ref=e119]: "*"
          - textbox "Mobile Number *" [ref=e120]
        - button "Create Account" [ref=e121] [cursor=pointer]
    - generic:
      - insertion:
        - generic:
          - iframe
  - contentinfo [ref=e122]:
    - generic [ref=e127]:
      - heading "Subscription" [level=2] [ref=e128]
      - generic [ref=e129]:
        - textbox "Your email address" [ref=e130]
        - button "" [ref=e131] [cursor=pointer]:
          - generic [ref=e132]: 
        - paragraph [ref=e133]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e137]: Copyright © 2021 All rights reserved
  - text: 
  - generic:
    - insertion:
      - generic:
        - iframe
```

# Test source

```ts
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
> 204 |     throw new Error(errorMsg);
      |           ^ Error:  Failed to select option "04" in: dropdown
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
```
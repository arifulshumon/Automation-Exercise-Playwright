# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> User Registration >> Register User with existing email
- Location: tests\auth.spec.ts:80:11

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 120000ms exceeded.
Call log:
  - waiting for locator('p:has-text("Email Address already exist!")')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
            - radio "Mr." [ref=e49]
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
          - textbox "Email *" [disabled] [ref=e61]: arif123@example.com
        - generic [ref=e62]:
          - generic [ref=e63]:
            - text: Password
            - superscript [ref=e64]: "*"
          - textbox "Password *" [ref=e65]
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
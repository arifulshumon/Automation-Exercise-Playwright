# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.spec.ts >> User Registration >> Login User with correct email and password
- Location: tests\auth.spec.ts:47:11

# Error details

```
Test timeout of 120000ms exceeded.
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
  - contentinfo [ref=e57]:
    - generic [ref=e62]:
      - heading "Subscription" [level=2] [ref=e63]
      - generic [ref=e64]:
        - textbox "Your email address" [ref=e65]
        - button "" [ref=e66] [cursor=pointer]:
          - generic [ref=e67]: 
        - paragraph [ref=e68]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e72]: Copyright © 2021 All rights reserved
  - text: 
  - generic:
    - insertion:
      - generic:
        - iframe
  - insertion [ref=e73]:
    - iframe [ref=e76]:
      - iframe [ref=f15e1]:
        - generic [ref=f19e2]:
          - iframe [ref=f19e5]:
            - generic [ref=f24e3]:
              - generic [ref=f24e4]:
                - generic [ref=f24e5]:
                  - paragraph [ref=f24e6]: Máster en Formación del Profesorado
                  - paragraph [ref=f24e8]: Habilitante para ejercer en España como profesor
                - generic [ref=f24e9]:
                  - paragraph [ref=f24e11]: Programa habilitante - 14 especialidades
                  - paragraph [ref=f24e13] [cursor=pointer]: Solicita Información
              - img [ref=f24e15]
          - generic [ref=f19e6]:
            - generic:
              - img [ref=f19e10] [cursor=pointer]
              - button [ref=f19e12] [cursor=pointer]:
                - img [ref=f19e13]
```
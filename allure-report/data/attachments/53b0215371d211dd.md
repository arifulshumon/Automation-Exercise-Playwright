# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: contactUS.spec.ts >> Menu Testing >> Contact Us Form
- Location: tests\contactUS.spec.ts:13:11

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Success! Your details have been submitted successfully."
Received: ""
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
    - insertion [ref=e44]:
      - iframe [ref=e46]:
        - generic [active] [ref=f6e1]:
          - generic [ref=f6e6]:
            - link [ref=f6e7] [cursor=pointer]:
              - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=9&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
              - img [ref=f6e8]
            - generic [ref=f6e10]:
              - generic [ref=f6e13]:
                - link "AI For DevOps Teams" [ref=f6e17] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=0&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
                - link "Stop jumping between tools. Run monitoring and incident response from one platform." [ref=f6e21] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=7&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
                  - text: Stop jumping
                  - generic [ref=f6e22]:
                    - text: between tools. Run monitoring and incident response
                    - text: from
                  - text: one platform.
              - generic [ref=f6e25]:
                - link:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=8&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
                - link "NOVA AI OPS" [ref=f6e27] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=1&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
                - link "Open" [ref=f6e29] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=8&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
                - link [ref=f6e30] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CHKOW4dY3arfpL7_C29gPpeypoAfIy-SzhwGjicuA4hXAjbcBEAEg_bSelQFgs5BaoAGon4yqPsgBCagDAcgDywSqBPkBT9Ak7ioAa7n4_tpSJ2iyVUCoMdM58neyhvMYXilVM0P9ZIXo0JKP9KGCosXMZ22PjK1pNo03ZSFmkZUj1G4zS2DTGc3wVZb1F6UmT7r6TaDsn7V8jO103m_9Y_6EuLHwzqA0I14gYCDjGmfa0l5-uN5nPj06vYJyDGpCWyfq4zBHiBk2QM-cwmXm3HQ6mmsapvmNr_An28KBQdGxVmie__ZdoO0eK8tr6_GMk3K_DnxElUdk9iQsWHug6pRIxicKFCMycgG7a9UVwMONjYQ0PLpCd-zr8ED-nFBYYqNJwUaLG777tz6zReNjwuISjvSr1UWUfx_HQjMvwAT-3ciY4QWIBe3ayIJZoAYugAeo19yJGagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYz6nZ1KiYlQNgAbEJr7IdRmA9IeyACgGYCwHICwGADAGiDAOQAQGqDQJCRMgNAeoNEwiI5NrUqJiVAxU_4RYFHSV2CnTwDQKIDgnYEwrQFQGYFgHKFgIKAPgWAYAXAbIXBBgBUAa6FwI4AbIYCRICpGYYLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE&num=1&cid=CAQS8wEAEQoqgTkqIiACLlJFvUtWDpatnYLogGlbx_tUwDuiglYyToTr0ZAreQKggQemkmTM_ksvAJbFME-OFn2_S2Gjv4kDTmiyzbH5t2tNdZKldmWQ7DIa1vhfiL0cXUvlZOzwOcro0O0_uNdDDEOTs12ZQHeGpgCi9o7_vrqcKp1V9_wGCPVm-DuG-hj9XToVCl60fX6_O145kPxRKAMFWYjEZ5sKDxvaMEfuFosAeWgqSQFPqWpPzEwRyhIU8j6GoiF1A6DRptQu7NuvTcEX0Rlz7ZjSfJ4G_8DbqZRt8zbNm9xX4bR-I5USB3_ROgr4WBuyh_AYAQ&sig=AOD64_1hJlntf3shq64IpIUWlRZ6plZQBg&client=ca-pub-1677597403311019&rf=1&nb=8&adurl=https://novaaiops.com/%3Fgad_source%3D5%26gad_campaignid%3D23896141165%26gclid%3DEAIaIQobChMI993a1KiYlQMVP-EWBR0ldgp0EAEYASAAEgL9PvD_BwE
                  - generic [ref=f6e32]:
                    - img [ref=f6e33]
                    - img [ref=f6e35]
          - img [ref=f6e43] [cursor=pointer]
          - button [ref=f6e45] [cursor=pointer]:
            - img [ref=f6e46]
          - iframe
    - generic [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e50]: "Note: Below contact form is for testing purpose."
        - heading "Get In Touch" [level=2] [ref=e51]
        - generic [ref=e53]:
          - textbox "Name" [ref=e55]: Test User
          - textbox "Email" [ref=e57]: testuser@example.com
          - textbox "Subject" [ref=e59]: Test Subject
          - textbox "Your Message Here" [ref=e61]: This is a test message.
          - button "Choose File" [ref=e63]
          - button "Submit" [active] [ref=e65] [cursor=pointer]
      - generic [ref=e67]:
        - heading "Feedback For Us" [level=2] [ref=e68]
        - generic [ref=e69]:
          - paragraph [ref=e70]: We really appreciate your response to our website.
          - paragraph [ref=e71]:
            - text: Kindly share your feedback with us at
            - link "feedback@automationexercise.com" [ref=e72] [cursor=pointer]:
              - /url: mailto:feedback@automationexercise.com
            - text: .
          - paragraph [ref=e73]: If you have any suggestion areas or improvements, do let us know. We will definitely work on it.
          - paragraph [ref=e74]: Thank you
  - generic:
    - insertion:
      - generic:
        - iframe
  - contentinfo [ref=e75]:
    - generic [ref=e80]:
      - heading "Subscription" [level=2] [ref=e81]
      - generic [ref=e82]:
        - textbox "Your email address" [ref=e83]
        - button "" [ref=e84] [cursor=pointer]:
          - generic [ref=e85]: 
        - paragraph [ref=e86]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e90]: Copyright © 2021 All rights reserved
  - link "" [ref=e91] [cursor=pointer]:
    - /url: "#top"
    - generic [ref=e92]: 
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
  76  |     const actual = await this.page.locator(locator).innerText();
  77  |     console.log(message ?? `Verify text [${type}]: "${expected}"`);
  78  | 
  79  |     switch (type) {
  80  |       case 'exact':
> 81  |         expect(actual.trim()).toBe(expected);
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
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
  177 |     await this.page.waitForSelector(locator, { state: 'visible' });
  178 | 
  179 |     const isVisible = await this.page.isVisible(locator);
  180 | 
  181 |     if (!isVisible) {
```
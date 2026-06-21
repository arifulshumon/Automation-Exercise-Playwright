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
Error: locator.innerText: Test timeout of 120000ms exceeded.
Call log:
  - waiting for locator('[data-qa="account-created"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - heading "IntegrityError at /signup" [level=1] [ref=e3]
    - generic [ref=e4]: "UNIQUE constraint failed: website_useraccount.email"
    - table [ref=e5]:
      - rowgroup [ref=e6]:
        - 'row "Request Method: POST" [ref=e7]':
          - rowheader "Request Method:" [ref=e8]
          - cell "POST" [ref=e9]
        - 'row "Request URL: https://automationexercise.com/signup" [ref=e10]':
          - rowheader "Request URL:" [ref=e11]
          - cell "https://automationexercise.com/signup" [ref=e12]
        - 'row "Django Version: 3.2.8" [ref=e13]':
          - rowheader "Django Version:" [ref=e14]
          - cell "3.2.8" [ref=e15]
        - 'row "Exception Type: IntegrityError" [ref=e16]':
          - rowheader "Exception Type:" [ref=e17]
          - cell "IntegrityError" [ref=e18]
        - 'row "Exception Value: UNIQUE constraint failed: website_useraccount.email" [ref=e19]':
          - rowheader "Exception Value:" [ref=e20]
          - 'cell "UNIQUE constraint failed: website_useraccount.email" [ref=e21]':
            - generic [ref=e22]: "UNIQUE constraint failed: website_useraccount.email"
        - 'row "Exception Location: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute" [ref=e23]':
          - rowheader "Exception Location:" [ref=e24]
          - cell "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute" [ref=e25]
        - 'row "Python Executable: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/bin/python3.7_bin" [ref=e26]':
          - rowheader "Python Executable:" [ref=e27]
          - cell "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/bin/python3.7_bin" [ref=e28]
        - 'row "Python Version: 3.7.17" [ref=e29]':
          - rowheader "Python Version:" [ref=e30]
          - cell "3.7.17" [ref=e31]
        - 'row "Python Path: [''/home/duhds4uw5648/automation_exercise'', ''/opt/alt/ruby27/share/passenger/helper-scripts'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload'', ''/opt/alt/python37/lib64/python3.7'', ''/opt/alt/python37/lib/python3.7'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages'', ''/home/duhds4uw5648/automation_exercise'']" [ref=e32]':
          - rowheader "Python Path:" [ref=e33]
          - cell "['/home/duhds4uw5648/automation_exercise', '/opt/alt/ruby27/share/passenger/helper-scripts', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload', '/opt/alt/python37/lib64/python3.7', '/opt/alt/python37/lib/python3.7', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages', '/home/duhds4uw5648/automation_exercise']" [ref=e34]:
            - generic [ref=e35]: "['/home/duhds4uw5648/automation_exercise', '/opt/alt/ruby27/share/passenger/helper-scripts', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload', '/opt/alt/python37/lib64/python3.7', '/opt/alt/python37/lib/python3.7', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages', '/home/duhds4uw5648/automation_exercise']"
        - 'row "Server time: Sun, 21 Jun 2026 16:00:02 +0530" [ref=e36]':
          - rowheader "Server time:" [ref=e37]
          - cell "Sun, 21 Jun 2026 16:00:02 +0530" [ref=e38]
  - generic [ref=e39]:
    - heading "Traceback Switch to copy-and-paste view" [level=2] [ref=e40]:
      - text: Traceback
      - link "Switch to copy-and-paste view" [ref=e42] [cursor=pointer]:
        - /url: "#"
    - list [ref=e44]:
      - listitem [ref=e45]:
        - code [ref=e46]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
        - text: ", line 84, in _execute"
        - list [ref=e48]:
          - listitem [ref=e49] [cursor=pointer]:
            - text: return self.cursor.execute(sql, params)
            - generic [ref=e50]: …
        - link "▶ Local vars" [ref=e52] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e53]:
        - code [ref=e54]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py
        - text: ", line 423, in execute"
        - list [ref=e56]:
          - listitem [ref=e57] [cursor=pointer]:
            - text: return Database.Cursor.execute(self, query, params)
            - generic [ref=e58]: …
        - link "▶ Local vars" [ref=e60] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e61]:
        - 'heading "The above exception (UNIQUE constraint failed: website_useraccount.email) was the direct cause of the following exception:" [level=3] [ref=e62]'
      - listitem [ref=e63]:
        - code [ref=e64]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/exception.py
        - text: ", line 47, in inner"
        - list [ref=e66]:
          - listitem [ref=e67] [cursor=pointer]:
            - text: response = get_response(request)
            - generic [ref=e68]: …
        - link "▶ Local vars" [ref=e70] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e71]:
        - code [ref=e72]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/base.py
        - text: ", line 181, in _get_response"
        - list [ref=e74]:
          - listitem [ref=e75] [cursor=pointer]:
            - text: response = wrapped_callback(request, *callback_args, **callback_kwargs)
            - generic [ref=e76]: …
        - link "▶ Local vars" [ref=e78] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e79]:
        - code [ref=e80]: /home/duhds4uw5648/automation_exercise/website/views.py
        - text: ", line 200, in signup"
        - list [ref=e82]:
          - listitem [ref=e83] [cursor=pointer]:
            - text: account.save()
            - generic [ref=e84]: …
        - link "▶ Local vars" [ref=e86] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e87]:
        - code [ref=e88]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
        - text: ", line 727, in save"
        - list [ref=e90]:
          - listitem [ref=e91] [cursor=pointer]:
            - text: force_update=force_update, update_fields=update_fields)
            - generic [ref=e92]: …
        - link "▶ Local vars" [ref=e94] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e95]:
        - code [ref=e96]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
        - text: ", line 765, in save_base"
        - list [ref=e98]:
          - listitem [ref=e99] [cursor=pointer]:
            - text: force_update, using, update_fields,
            - generic [ref=e100]: …
        - link "▶ Local vars" [ref=e102] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e103]:
        - code [ref=e104]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
        - text: ", line 868, in _save_table"
        - list [ref=e106]:
          - listitem [ref=e107] [cursor=pointer]:
            - text: results = self._do_insert(cls._base_manager, using, fields, returning_fields, raw)
            - generic [ref=e108]: …
        - link "▶ Local vars" [ref=e110] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e111]:
        - code [ref=e112]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
        - text: ", line 908, in _do_insert"
        - list [ref=e114]:
          - listitem [ref=e115] [cursor=pointer]:
            - text: using=using, raw=raw,
            - generic [ref=e116]: …
        - link "▶ Local vars" [ref=e118] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e119]:
        - code [ref=e120]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/manager.py
        - text: ", line 85, in manager_method"
        - list [ref=e122]:
          - listitem [ref=e123] [cursor=pointer]:
            - text: return getattr(self.get_queryset(), name)(*args, **kwargs)
            - generic [ref=e124]: …
        - link "▶ Local vars" [ref=e126] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e127]:
        - code [ref=e128]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/query.py
        - text: ", line 1270, in _insert"
        - list [ref=e130]:
          - listitem [ref=e131] [cursor=pointer]:
            - text: return query.get_compiler(using=using).execute_sql(returning_fields)
            - generic [ref=e132]: …
        - link "▶ Local vars" [ref=e134] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e135]:
        - code [ref=e136]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/sql/compiler.py
        - text: ", line 1416, in execute_sql"
        - list [ref=e138]:
          - listitem [ref=e139] [cursor=pointer]:
            - text: cursor.execute(sql, params)
            - generic [ref=e140]: …
        - link "▶ Local vars" [ref=e142] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e143]:
        - code [ref=e144]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
        - text: ", line 98, in execute"
        - list [ref=e146]:
          - listitem [ref=e147] [cursor=pointer]:
            - text: return super().execute(sql, params)
            - generic [ref=e148]: …
        - link "▶ Local vars" [ref=e150] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e151]:
        - code [ref=e152]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
        - text: ", line 66, in execute"
        - list [ref=e154]:
          - listitem [ref=e155] [cursor=pointer]:
            - text: return self._execute_with_wrappers(sql, params, many=False, executor=self._execute)
            - generic [ref=e156]: …
        - link "▶ Local vars" [ref=e158] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e159]:
        - code [ref=e160]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
        - text: ", line 75, in _execute_with_wrappers"
        - list [ref=e162]:
          - listitem [ref=e163] [cursor=pointer]:
            - text: return executor(sql, params, many, context)
            - generic [ref=e164]: …
        - link "▶ Local vars" [ref=e166] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e167]:
        - code [ref=e168]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
        - text: ", line 84, in _execute"
        - list [ref=e170]:
          - listitem [ref=e171] [cursor=pointer]:
            - text: return self.cursor.execute(sql, params)
            - generic [ref=e172]: …
        - link "▶ Local vars" [ref=e174] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e175]:
        - code [ref=e176]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/utils.py
        - text: ", line 90, in __exit__"
        - list [ref=e178]:
          - listitem [ref=e179] [cursor=pointer]:
            - text: raise dj_exc_value.with_traceback(traceback) from exc_value
            - generic [ref=e180]: …
        - link "▶ Local vars" [ref=e182] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e183]:
        - code [ref=e184]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
        - text: ", line 84, in _execute"
        - list [ref=e186]:
          - listitem [ref=e187] [cursor=pointer]:
            - text: return self.cursor.execute(sql, params)
            - generic [ref=e188]: …
        - link "▶ Local vars" [ref=e190] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e191]:
        - code [ref=e192]: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py
        - text: ", line 423, in execute"
        - list [ref=e194]:
          - listitem [ref=e195] [cursor=pointer]:
            - text: return Database.Cursor.execute(self, query, params)
            - generic [ref=e196]: …
        - link "▶ Local vars" [ref=e198] [cursor=pointer]:
          - /url: "#"
  - generic [ref=e199]:
    - heading "Request information" [level=2] [ref=e200]
    - heading "USER" [level=3] [ref=e201]
    - paragraph [ref=e202]: AnonymousUser
    - heading "GET" [level=3] [ref=e203]
    - paragraph [ref=e204]: No GET data
    - heading "POST" [level=3] [ref=e205]
    - table [ref=e206]:
      - rowgroup [ref=e207]:
        - row "Variable Value" [ref=e208]:
          - columnheader "Variable" [ref=e209]
          - columnheader "Value" [ref=e210]
      - rowgroup [ref=e211]:
        - row "csrfmiddlewaretoken 'SHSgWEMVuaPxUOxZuaJ8EIKJ1QBZPfSUCvRP191Pe8hLm6ZflLBVinodQXtfDBcD'" [ref=e212]:
          - cell "csrfmiddlewaretoken" [ref=e213]
          - cell "'SHSgWEMVuaPxUOxZuaJ8EIKJ1QBZPfSUCvRP191Pe8hLm6ZflLBVinodQXtfDBcD'" [ref=e214]:
            - generic [ref=e215]: "'SHSgWEMVuaPxUOxZuaJ8EIKJ1QBZPfSUCvRP191Pe8hLm6ZflLBVinodQXtfDBcD'"
        - row "title 'Mr'" [ref=e216]:
          - cell "title" [ref=e217]
          - cell "'Mr'" [ref=e218]:
            - generic [ref=e219]: "'Mr'"
        - row "name 'Shaik'" [ref=e220]:
          - cell "name" [ref=e221]
          - cell "'Shaik'" [ref=e222]:
            - generic [ref=e223]: "'Shaik'"
        - row "email_address 'shaikh307@example.com'" [ref=e224]:
          - cell "email_address" [ref=e225]
          - cell "'shaikh307@example.com'" [ref=e226]:
            - generic [ref=e227]: "'shaikh307@example.com'"
        - row "password 'password123'" [ref=e228]:
          - cell "password" [ref=e229]
          - cell "'password123'" [ref=e230]:
            - generic [ref=e231]: "'password123'"
        - row "days '10'" [ref=e232]:
          - cell "days" [ref=e233]
          - cell "'10'" [ref=e234]:
            - generic [ref=e235]: "'10'"
        - row "months '5'" [ref=e236]:
          - cell "months" [ref=e237]
          - cell "'5'" [ref=e238]:
            - generic [ref=e239]: "'5'"
        - row "years '1990'" [ref=e240]:
          - cell "years" [ref=e241]
          - cell "'1990'" [ref=e242]:
            - generic [ref=e243]: "'1990'"
        - row "newsletter '1'" [ref=e244]:
          - cell "newsletter" [ref=e245]
          - cell "'1'" [ref=e246]:
            - generic [ref=e247]: "'1'"
        - row "optin '1'" [ref=e248]:
          - cell "optin" [ref=e249]
          - cell "'1'" [ref=e250]:
            - generic [ref=e251]: "'1'"
        - row "first_name 'Shaik'" [ref=e252]:
          - cell "first_name" [ref=e253]
          - cell "'Shaik'" [ref=e254]:
            - generic [ref=e255]: "'Shaik'"
        - row "last_name 'Shaik'" [ref=e256]:
          - cell "last_name" [ref=e257]
          - cell "'Shaik'" [ref=e258]:
            - generic [ref=e259]: "'Shaik'"
        - row "company 'Example Inc.'" [ref=e260]:
          - cell "company" [ref=e261]
          - cell "'Example Inc.'" [ref=e262]:
            - generic [ref=e263]: "'Example Inc.'"
        - row "address1 '123 Main St'" [ref=e264]:
          - cell "address1" [ref=e265]
          - cell "'123 Main St'" [ref=e266]:
            - generic [ref=e267]: "'123 Main St'"
        - row "address2 'Apt 4B'" [ref=e268]:
          - cell "address2" [ref=e269]
          - cell "'Apt 4B'" [ref=e270]:
            - generic [ref=e271]: "'Apt 4B'"
        - row "country 'United States'" [ref=e272]:
          - cell "country" [ref=e273]
          - cell "'United States'" [ref=e274]:
            - generic [ref=e275]: "'United States'"
        - row "state 'California'" [ref=e276]:
          - cell "state" [ref=e277]
          - cell "'California'" [ref=e278]:
            - generic [ref=e279]: "'California'"
        - row "city 'Los Angeles'" [ref=e280]:
          - cell "city" [ref=e281]
          - cell "'Los Angeles'" [ref=e282]:
            - generic [ref=e283]: "'Los Angeles'"
        - row "zipcode '90001'" [ref=e284]:
          - cell "zipcode" [ref=e285]
          - cell "'90001'" [ref=e286]:
            - generic [ref=e287]: "'90001'"
        - row "mobile_number '1234567890'" [ref=e288]:
          - cell "mobile_number" [ref=e289]
          - cell "'1234567890'" [ref=e290]:
            - generic [ref=e291]: "'1234567890'"
        - row "form_type 'create_account'" [ref=e292]:
          - cell "form_type" [ref=e293]
          - cell "'create_account'" [ref=e294]:
            - generic [ref=e295]: "'create_account'"
    - heading "FILES" [level=3] [ref=e296]
    - paragraph [ref=e297]: No FILES data
    - heading "COOKIES" [level=3] [ref=e298]
    - table [ref=e299]:
      - rowgroup [ref=e300]:
        - row "Variable Value" [ref=e301]:
          - columnheader "Variable" [ref=e302]
          - columnheader "Value" [ref=e303]
      - rowgroup [ref=e304]:
        - row "csrftoken '78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd'" [ref=e305]:
          - cell "csrftoken" [ref=e306]
          - cell "'78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd'" [ref=e307]:
            - generic [ref=e308]: "'78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd'"
        - row "__gads 'ID=c138d5d5912de148:T=1782037799:RT=1782037799:S=ALNI_MamxTxEUP7wx5bqS5riEiua9L8JbA'" [ref=e309]:
          - cell "__gads" [ref=e310]
          - cell "'ID=c138d5d5912de148:T=1782037799:RT=1782037799:S=ALNI_MamxTxEUP7wx5bqS5riEiua9L8JbA'" [ref=e311]:
            - generic [ref=e312]: "'ID=c138d5d5912de148:T=1782037799:RT=1782037799:S=ALNI_MamxTxEUP7wx5bqS5riEiua9L8JbA'"
        - row "__gpi 'UID=0000147b19cc921a:T=1782037799:RT=1782037799:S=ALNI_MbGlju8UGTPU6xLytFmpNp4gyQzXA'" [ref=e313]:
          - cell "__gpi" [ref=e314]
          - cell "'UID=0000147b19cc921a:T=1782037799:RT=1782037799:S=ALNI_MbGlju8UGTPU6xLytFmpNp4gyQzXA'" [ref=e315]:
            - generic [ref=e316]: "'UID=0000147b19cc921a:T=1782037799:RT=1782037799:S=ALNI_MbGlju8UGTPU6xLytFmpNp4gyQzXA'"
        - row "__eoi 'ID=1925448df9eef590:T=1782037799:RT=1782037799:S=AA-AfjbcoBh8gT7-Sr7_UTxE92wj'" [ref=e317]:
          - cell "__eoi" [ref=e318]
          - cell "'ID=1925448df9eef590:T=1782037799:RT=1782037799:S=AA-AfjbcoBh8gT7-Sr7_UTxE92wj'" [ref=e319]:
            - generic [ref=e320]: "'ID=1925448df9eef590:T=1782037799:RT=1782037799:S=AA-AfjbcoBh8gT7-Sr7_UTxE92wj'"
        - row "FCCDCF '%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%221f0faa6b-8e4d-4516-b6a0-ad4b68a38101%5C%22%2C%5B1782037851%2C995000000%5D%5D%22%5D%5D%5D'" [ref=e321]:
          - cell "FCCDCF" [ref=e322]
          - cell "'%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%221f0faa6b-8e4d-4516-b6a0-ad4b68a38101%5C%22%2C%5B1782037851%2C995000000%5D%5D%22%5D%5D%5D'" [ref=e323]:
            - generic [ref=e324]: "'%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%221f0faa6b-8e4d-4516-b6a0-ad4b68a38101%5C%22%2C%5B1782037851%2C995000000%5D%5D%22%5D%5D%5D'"
        - row "FCNEC '%5B%5B%22AKsRol_NOCaZAdarBuGZBpZR_GsBGLLUJOm2XEoWSxLJhi4GpyW-5JJNYhsl4fd0G4YoPqEHwTsiNDBjUtIkRauF6o34ZJwJ1ilhuiPNH2OjE_WezFDH1-XFxuboz8d3xaZEaU-_6zlRiLGfRXNbYrnaX-wqhblMaQ%3D%3D%22%5D%5D'" [ref=e325]:
          - cell "FCNEC" [ref=e326]
          - cell "'%5B%5B%22AKsRol_NOCaZAdarBuGZBpZR_GsBGLLUJOm2XEoWSxLJhi4GpyW-5JJNYhsl4fd0G4YoPqEHwTsiNDBjUtIkRauF6o34ZJwJ1ilhuiPNH2OjE_WezFDH1-XFxuboz8d3xaZEaU-_6zlRiLGfRXNbYrnaX-wqhblMaQ%3D%3D%22%5D%5D'" [ref=e327]:
            - generic [ref=e328]: "'%5B%5B%22AKsRol_NOCaZAdarBuGZBpZR_GsBGLLUJOm2XEoWSxLJhi4GpyW-5JJNYhsl4fd0G4YoPqEHwTsiNDBjUtIkRauF6o34ZJwJ1ilhuiPNH2OjE_WezFDH1-XFxuboz8d3xaZEaU-_6zlRiLGfRXNbYrnaX-wqhblMaQ%3D%3D%22%5D%5D'"
    - heading "META" [level=3] [ref=e329]
    - table [ref=e330]:
      - rowgroup [ref=e331]:
        - row "Variable Value" [ref=e332]:
          - columnheader "Variable" [ref=e333]
          - columnheader "Value" [ref=e334]
      - rowgroup [ref=e335]:
        - row "CONTENT_LENGTH '423'" [ref=e336]:
          - cell "CONTENT_LENGTH" [ref=e337]
          - cell "'423'" [ref=e338]:
            - generic [ref=e339]: "'423'"
        - row "CONTENT_TYPE 'application/x-www-form-urlencoded'" [ref=e340]:
          - cell "CONTENT_TYPE" [ref=e341]
          - cell "'application/x-www-form-urlencoded'" [ref=e342]:
            - generic [ref=e343]: "'application/x-www-form-urlencoded'"
        - row "CSRF_COOKIE '78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd'" [ref=e344]:
          - cell "CSRF_COOKIE" [ref=e345]
          - cell "'78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd'" [ref=e346]:
            - generic [ref=e347]: "'78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd'"
        - row "H2PUSH 'off'" [ref=e348]:
          - cell "H2PUSH" [ref=e349]
          - cell "'off'" [ref=e350]:
            - generic [ref=e351]: "'off'"
        - row "H2_PUSH 'off'" [ref=e352]:
          - cell "H2_PUSH" [ref=e353]
          - cell "'off'" [ref=e354]:
            - generic [ref=e355]: "'off'"
        - row "H2_PUSHED ''" [ref=e356]:
          - cell "H2_PUSHED" [ref=e357]
          - cell "''" [ref=e358]:
            - generic [ref=e359]: "''"
        - row "H2_PUSHED_ON ''" [ref=e360]:
          - cell "H2_PUSHED_ON" [ref=e361]
          - cell "''" [ref=e362]:
            - generic [ref=e363]: "''"
        - row "H2_STREAM_ID '881'" [ref=e364]:
          - cell "H2_STREAM_ID" [ref=e365]
          - cell "'881'" [ref=e366]:
            - generic [ref=e367]: "'881'"
        - row "H2_STREAM_TAG '151098-2248-881'" [ref=e368]:
          - cell "H2_STREAM_TAG" [ref=e369]
          - cell "'151098-2248-881'" [ref=e370]:
            - generic [ref=e371]: "'151098-2248-881'"
        - row "HTTP2 'on'" [ref=e372]:
          - cell "HTTP2" [ref=e373]
          - cell "'on'" [ref=e374]:
            - generic [ref=e375]: "'on'"
        - row "HTTPS 'on'" [ref=e376]:
          - cell "HTTPS" [ref=e377]
          - cell "'on'" [ref=e378]:
            - generic [ref=e379]: "'on'"
        - row "HTTP_ACCEPT 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'" [ref=e380]:
          - cell "HTTP_ACCEPT" [ref=e381]
          - cell "'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'" [ref=e382]:
            - generic [ref=e383]: "'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'"
        - row "HTTP_ACCEPT_ENCODING 'gzip, br'" [ref=e384]:
          - cell "HTTP_ACCEPT_ENCODING" [ref=e385]
          - cell "'gzip, br'" [ref=e386]:
            - generic [ref=e387]: "'gzip, br'"
        - row "HTTP_ACCEPT_LANGUAGE 'en-US'" [ref=e388]:
          - cell "HTTP_ACCEPT_LANGUAGE" [ref=e389]
          - cell "'en-US'" [ref=e390]:
            - generic [ref=e391]: "'en-US'"
        - row "HTTP_CACHE_CONTROL 'max-age=0'" [ref=e392]:
          - cell "HTTP_CACHE_CONTROL" [ref=e393]
          - cell "'max-age=0'" [ref=e394]:
            - generic [ref=e395]: "'max-age=0'"
        - row "HTTP_CDN_LOOP 'cloudflare; loops=1'" [ref=e396]:
          - cell "HTTP_CDN_LOOP" [ref=e397]
          - cell "'cloudflare; loops=1'" [ref=e398]:
            - generic [ref=e399]: "'cloudflare; loops=1'"
        - row "HTTP_CF_CONNECTING_IP '103.115.242.113'" [ref=e400]:
          - cell "HTTP_CF_CONNECTING_IP" [ref=e401]
          - cell "'103.115.242.113'" [ref=e402]:
            - generic [ref=e403]: "'103.115.242.113'"
        - row "HTTP_CF_IPCOUNTRY 'BD'" [ref=e404]:
          - cell "HTTP_CF_IPCOUNTRY" [ref=e405]
          - cell "'BD'" [ref=e406]:
            - generic [ref=e407]: "'BD'"
        - row "HTTP_CF_RAY 'a0f255e72ab90ed7-DAC'" [ref=e408]:
          - cell "HTTP_CF_RAY" [ref=e409]
          - cell "'a0f255e72ab90ed7-DAC'" [ref=e410]:
            - generic [ref=e411]: "'a0f255e72ab90ed7-DAC'"
        - 'row "HTTP_CF_VISITOR ''{\"scheme\":\"https\"}''" [ref=e412]':
          - cell "HTTP_CF_VISITOR" [ref=e413]
          - 'cell "''{\"scheme\":\"https\"}''" [ref=e414]':
            - generic [ref=e415]: "'{\"scheme\":\"https\"}'"
        - row "HTTP_COOKIE ('csrftoken=78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd; ' '__gads=ID=c138d5d5912de148:T=1782037799:RT=1782037799:S=ALNI_MamxTxEUP7wx5bqS5riEiua9L8JbA; ' '__gpi=UID=0000147b19cc921a:T=1782037799:RT=1782037799:S=ALNI_MbGlju8UGTPU6xLytFmpNp4gyQzXA; ' '__eoi=ID=1925448df9eef590:T=1782037799:RT=1782037799:S=AA-AfjbcoBh8gT7-Sr7_UTxE92wj; ' 'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%221f0faa6b-8e4d-4516-b6a0-ad4b68a38101%5C%22%2C%5B1782037851%2C995000000%5D%5D%22%5D%5D%5D; ' 'FCNEC=%5B%5B%22AKsRol_NOCaZAdarBuGZBpZR_GsBGLLUJOm2XEoWSxLJhi4GpyW-5JJNYhsl4fd0G4YoPqEHwTsiNDBjUtIkRauF6o34ZJwJ1ilhuiPNH2OjE_WezFDH1-XFxuboz8d3xaZEaU-_6zlRiLGfRXNbYrnaX-wqhblMaQ%3D%3D%22%5D%5D')" [ref=e416]:
          - cell "HTTP_COOKIE" [ref=e417]
          - cell "('csrftoken=78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd; ' '__gads=ID=c138d5d5912de148:T=1782037799:RT=1782037799:S=ALNI_MamxTxEUP7wx5bqS5riEiua9L8JbA; ' '__gpi=UID=0000147b19cc921a:T=1782037799:RT=1782037799:S=ALNI_MbGlju8UGTPU6xLytFmpNp4gyQzXA; ' '__eoi=ID=1925448df9eef590:T=1782037799:RT=1782037799:S=AA-AfjbcoBh8gT7-Sr7_UTxE92wj; ' 'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%221f0faa6b-8e4d-4516-b6a0-ad4b68a38101%5C%22%2C%5B1782037851%2C995000000%5D%5D%22%5D%5D%5D; ' 'FCNEC=%5B%5B%22AKsRol_NOCaZAdarBuGZBpZR_GsBGLLUJOm2XEoWSxLJhi4GpyW-5JJNYhsl4fd0G4YoPqEHwTsiNDBjUtIkRauF6o34ZJwJ1ilhuiPNH2OjE_WezFDH1-XFxuboz8d3xaZEaU-_6zlRiLGfRXNbYrnaX-wqhblMaQ%3D%3D%22%5D%5D')" [ref=e418]:
            - generic [ref=e419]: ('csrftoken=78NIRuMwPOKF7i2nVw4ztqlR4Eu126BuRWMhWZ1qzMcTzAuDM7Wm75ZlTLmhQsVd; ' '__gads=ID=c138d5d5912de148:T=1782037799:RT=1782037799:S=ALNI_MamxTxEUP7wx5bqS5riEiua9L8JbA; ' '__gpi=UID=0000147b19cc921a:T=1782037799:RT=1782037799:S=ALNI_MbGlju8UGTPU6xLytFmpNp4gyQzXA; ' '__eoi=ID=1925448df9eef590:T=1782037799:RT=1782037799:S=AA-AfjbcoBh8gT7-Sr7_UTxE92wj; ' 'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%221f0faa6b-8e4d-4516-b6a0-ad4b68a38101%5C%22%2C%5B1782037851%2C995000000%5D%5D%22%5D%5D%5D; ' 'FCNEC=%5B%5B%22AKsRol_NOCaZAdarBuGZBpZR_GsBGLLUJOm2XEoWSxLJhi4GpyW-5JJNYhsl4fd0G4YoPqEHwTsiNDBjUtIkRauF6o34ZJwJ1ilhuiPNH2OjE_WezFDH1-XFxuboz8d3xaZEaU-_6zlRiLGfRXNbYrnaX-wqhblMaQ%3D%3D%22%5D%5D')
        - row "HTTP_HOST 'automationexercise.com'" [ref=e420]:
          - cell "HTTP_HOST" [ref=e421]
          - cell "'automationexercise.com'" [ref=e422]:
            - generic [ref=e423]: "'automationexercise.com'"
        - row "HTTP_ORIGIN 'https://automationexercise.com'" [ref=e424]:
          - cell "HTTP_ORIGIN" [ref=e425]
          - cell "'https://automationexercise.com'" [ref=e426]:
            - generic [ref=e427]: "'https://automationexercise.com'"
        - row "HTTP_PRIORITY 'u=0, i'" [ref=e428]:
          - cell "HTTP_PRIORITY" [ref=e429]
          - cell "'u=0, i'" [ref=e430]:
            - generic [ref=e431]: "'u=0, i'"
        - row "HTTP_REFERER 'https://automationexercise.com/signup'" [ref=e432]:
          - cell "HTTP_REFERER" [ref=e433]
          - cell "'https://automationexercise.com/signup'" [ref=e434]:
            - generic [ref=e435]: "'https://automationexercise.com/signup'"
        - row "HTTP_SEC_CH_UA '\"HeadlessChrome\";v=\"149\", \"Chromium\";v=\"149\", \"Not)A;Brand\";v=\"24\"'" [ref=e436]:
          - cell "HTTP_SEC_CH_UA" [ref=e437]
          - cell "'\"HeadlessChrome\";v=\"149\", \"Chromium\";v=\"149\", \"Not)A;Brand\";v=\"24\"'" [ref=e438]:
            - generic [ref=e439]: "'\"HeadlessChrome\";v=\"149\", \"Chromium\";v=\"149\", \"Not)A;Brand\";v=\"24\"'"
        - row "HTTP_SEC_CH_UA_MOBILE '?0'" [ref=e440]:
          - cell "HTTP_SEC_CH_UA_MOBILE" [ref=e441]
          - cell "'?0'" [ref=e442]:
            - generic [ref=e443]: "'?0'"
        - row "HTTP_SEC_CH_UA_PLATFORM '\"Windows\"'" [ref=e444]:
          - cell "HTTP_SEC_CH_UA_PLATFORM" [ref=e445]
          - cell "'\"Windows\"'" [ref=e446]:
            - generic [ref=e447]: "'\"Windows\"'"
        - row "HTTP_SEC_FETCH_DEST 'document'" [ref=e448]:
          - cell "HTTP_SEC_FETCH_DEST" [ref=e449]
          - cell "'document'" [ref=e450]:
            - generic [ref=e451]: "'document'"
        - row "HTTP_SEC_FETCH_MODE 'navigate'" [ref=e452]:
          - cell "HTTP_SEC_FETCH_MODE" [ref=e453]
          - cell "'navigate'" [ref=e454]:
            - generic [ref=e455]: "'navigate'"
        - row "HTTP_SEC_FETCH_SITE 'same-origin'" [ref=e456]:
          - cell "HTTP_SEC_FETCH_SITE" [ref=e457]
          - cell "'same-origin'" [ref=e458]:
            - generic [ref=e459]: "'same-origin'"
        - row "HTTP_SEC_FETCH_USER '?1'" [ref=e460]:
          - cell "HTTP_SEC_FETCH_USER" [ref=e461]
          - cell "'?1'" [ref=e462]:
            - generic [ref=e463]: "'?1'"
        - row "HTTP_UPGRADE_INSECURE_REQUESTS '1'" [ref=e464]:
          - cell "HTTP_UPGRADE_INSECURE_REQUESTS" [ref=e465]
          - cell "'1'" [ref=e466]:
            - generic [ref=e467]: "'1'"
        - row "HTTP_USER_AGENT ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like ' 'Gecko) Chrome/149.0.7827.55 Safari/537.36')" [ref=e468]:
          - cell "HTTP_USER_AGENT" [ref=e469]
          - cell "('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like ' 'Gecko) Chrome/149.0.7827.55 Safari/537.36')" [ref=e470]:
            - generic [ref=e471]: ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like ' 'Gecko) Chrome/149.0.7827.55 Safari/537.36')
        - row "HTTP_X_FORWARDED_PROTO 'https'" [ref=e472]:
          - cell "HTTP_X_FORWARDED_PROTO" [ref=e473]
          - cell "'https'" [ref=e474]:
            - generic [ref=e475]: "'https'"
        - row "HTTP_X_HTTPS '1'" [ref=e476]:
          - cell "HTTP_X_HTTPS" [ref=e477]
          - cell "'1'" [ref=e478]:
            - generic [ref=e479]: "'1'"
        - row "PASSENGER_CONNECT_PASSWORD '********************'" [ref=e480]:
          - cell "PASSENGER_CONNECT_PASSWORD" [ref=e481]
          - cell "'********************'" [ref=e482]:
            - generic [ref=e483]: "'********************'"
        - row "PATH_INFO '/signup'" [ref=e484]:
          - cell "PATH_INFO" [ref=e485]
          - cell "'/signup'" [ref=e486]:
            - generic [ref=e487]: "'/signup'"
        - row "QUERY_STRING ''" [ref=e488]:
          - cell "QUERY_STRING" [ref=e489]
          - cell "''" [ref=e490]:
            - generic [ref=e491]: "''"
        - row "REMOTE_ADDR '103.115.242.113'" [ref=e492]:
          - cell "REMOTE_ADDR" [ref=e493]
          - cell "'103.115.242.113'" [ref=e494]:
            - generic [ref=e495]: "'103.115.242.113'"
        - row "REMOTE_PORT '11837'" [ref=e496]:
          - cell "REMOTE_PORT" [ref=e497]
          - cell "'11837'" [ref=e498]:
            - generic [ref=e499]: "'11837'"
        - row "REQUEST_METHOD 'POST'" [ref=e500]:
          - cell "REQUEST_METHOD" [ref=e501]
          - cell "'POST'" [ref=e502]:
            - generic [ref=e503]: "'POST'"
        - row "REQUEST_URI '/signup'" [ref=e504]:
          - cell "REQUEST_URI" [ref=e505]
          - cell "'/signup'" [ref=e506]:
            - generic [ref=e507]: "'/signup'"
        - row "SCRIPT_NAME ''" [ref=e508]:
          - cell "SCRIPT_NAME" [ref=e509]
          - cell "''" [ref=e510]:
            - generic [ref=e511]: "''"
        - row "SCRIPT_URI 'https://automationexercise.com/signup'" [ref=e512]:
          - cell "SCRIPT_URI" [ref=e513]
          - cell "'https://automationexercise.com/signup'" [ref=e514]:
            - generic [ref=e515]: "'https://automationexercise.com/signup'"
        - row "SCRIPT_URL '/signup'" [ref=e516]:
          - cell "SCRIPT_URL" [ref=e517]
          - cell "'/signup'" [ref=e518]:
            - generic [ref=e519]: "'/signup'"
        - row "SERVER_NAME 'automationexercise.com'" [ref=e520]:
          - cell "SERVER_NAME" [ref=e521]
          - cell "'automationexercise.com'" [ref=e522]:
            - generic [ref=e523]: "'automationexercise.com'"
        - row "SERVER_PORT '443'" [ref=e524]:
          - cell "SERVER_PORT" [ref=e525]
          - cell "'443'" [ref=e526]:
            - generic [ref=e527]: "'443'"
        - row "SERVER_PROTOCOL 'HTTP/1.1'" [ref=e528]:
          - cell "SERVER_PROTOCOL" [ref=e529]
          - cell "'HTTP/1.1'" [ref=e530]:
            - generic [ref=e531]: "'HTTP/1.1'"
        - row "SERVER_SOFTWARE ('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 ' 'Phusion_Passenger/6.1.2')" [ref=e532]:
          - cell "SERVER_SOFTWARE" [ref=e533]
          - cell "('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 ' 'Phusion_Passenger/6.1.2')" [ref=e534]:
            - generic [ref=e535]: ('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 ' 'Phusion_Passenger/6.1.2')
        - row "SSL_TLS_SNI 'automationexercise.com'" [ref=e536]:
          - cell "SSL_TLS_SNI" [ref=e537]
          - cell "'automationexercise.com'" [ref=e538]:
            - generic [ref=e539]: "'automationexercise.com'"
        - row "UNIQUE_ID 'aje9KltmiyHNm5LIyROwoAAAgSk'" [ref=e540]:
          - cell "UNIQUE_ID" [ref=e541]
          - cell "'aje9KltmiyHNm5LIyROwoAAAgSk'" [ref=e542]:
            - generic [ref=e543]: "'aje9KltmiyHNm5LIyROwoAAAgSk'"
        - row "USER_ID '8307509'" [ref=e544]:
          - cell "USER_ID" [ref=e545]
          - cell "'8307509'" [ref=e546]:
            - generic [ref=e547]: "'8307509'"
        - row "passenger.hijack '********************'" [ref=e548]:
          - cell "passenger.hijack" [ref=e549]
          - cell "'********************'" [ref=e550]:
            - generic [ref=e551]: "'********************'"
        - row "wsgi.errors <_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>" [ref=e552]:
          - cell "wsgi.errors" [ref=e553]
          - cell "<_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>" [ref=e554]:
            - generic [ref=e555]: <_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>
        - row "wsgi.input <_io.BufferedReader name=12>" [ref=e556]:
          - cell "wsgi.input" [ref=e557]
          - cell "<_io.BufferedReader name=12>" [ref=e558]:
            - generic [ref=e559]: <_io.BufferedReader name=12>
        - row "wsgi.multiprocess True" [ref=e560]:
          - cell "wsgi.multiprocess" [ref=e561]
          - cell "True" [ref=e562]:
            - generic [ref=e563]: "True"
        - row "wsgi.multithread False" [ref=e564]:
          - cell "wsgi.multithread" [ref=e565]
          - cell "False" [ref=e566]:
            - generic [ref=e567]: "False"
        - row "wsgi.run_once False" [ref=e568]:
          - cell "wsgi.run_once" [ref=e569]
          - cell "False" [ref=e570]:
            - generic [ref=e571]: "False"
        - row "wsgi.url_scheme 'https'" [ref=e572]:
          - cell "wsgi.url_scheme" [ref=e573]
          - cell "'https'" [ref=e574]:
            - generic [ref=e575]: "'https'"
        - row "wsgi.version (1, 0)" [ref=e576]:
          - cell "wsgi.version" [ref=e577]
          - cell "(1, 0)" [ref=e578]:
            - generic [ref=e579]: (1, 0)
    - heading "Settings" [level=3] [ref=e580]
    - heading "Using settings module automation_exercise.settings" [level=4] [ref=e581]:
      - text: Using settings module
      - code [ref=e582]: automation_exercise.settings
    - table [ref=e583]:
      - rowgroup [ref=e584]:
        - row "Setting Value" [ref=e585]:
          - columnheader "Setting" [ref=e586]
          - columnheader "Value" [ref=e587]
      - rowgroup [ref=e588]:
        - 'row "ABSOLUTE_URL_OVERRIDES {}" [ref=e589]':
          - cell "ABSOLUTE_URL_OVERRIDES" [ref=e590]
          - 'cell "{}" [ref=e591]':
            - generic [ref=e592]: "{}"
        - row "ADMINS []" [ref=e593]:
          - cell "ADMINS" [ref=e594]
          - cell "[]" [ref=e595]:
            - generic [ref=e596]: "[]"
        - row "ALLOWED_HOSTS ['*']" [ref=e597]:
          - cell "ALLOWED_HOSTS" [ref=e598]
          - cell "['*']" [ref=e599]:
            - generic [ref=e600]: "['*']"
        - row "APPEND_SLASH True" [ref=e601]:
          - cell "APPEND_SLASH" [ref=e602]
          - cell "True" [ref=e603]:
            - generic [ref=e604]: "True"
        - row "AUTHENTICATION_BACKENDS ['django.contrib.auth.backends.ModelBackend']" [ref=e605]:
          - cell "AUTHENTICATION_BACKENDS" [ref=e606]
          - cell "['django.contrib.auth.backends.ModelBackend']" [ref=e607]:
            - generic [ref=e608]: "['django.contrib.auth.backends.ModelBackend']"
        - row "AUTH_PASSWORD_VALIDATORS '********************'" [ref=e609]:
          - cell "AUTH_PASSWORD_VALIDATORS" [ref=e610]
          - cell "'********************'" [ref=e611]:
            - generic [ref=e612]: "'********************'"
        - row "AUTH_USER_MODEL 'auth.User'" [ref=e613]:
          - cell "AUTH_USER_MODEL" [ref=e614]
          - cell "'auth.User'" [ref=e615]:
            - generic [ref=e616]: "'auth.User'"
        - row "BASE_DIR PosixPath('/home/duhds4uw5648/automation_exercise')" [ref=e617]:
          - cell "BASE_DIR" [ref=e618]
          - cell "PosixPath('/home/duhds4uw5648/automation_exercise')" [ref=e619]:
            - generic [ref=e620]: PosixPath('/home/duhds4uw5648/automation_exercise')
        - 'row "CACHES {''default'': {''BACKEND'': ''django.core.cache.backends.locmem.LocMemCache''}}" [ref=e621]':
          - cell "CACHES" [ref=e622]
          - 'cell "{''default'': {''BACKEND'': ''django.core.cache.backends.locmem.LocMemCache''}}" [ref=e623]':
            - generic [ref=e624]: "{'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}}"
        - row "CACHE_MIDDLEWARE_ALIAS 'default'" [ref=e625]:
          - cell "CACHE_MIDDLEWARE_ALIAS" [ref=e626]
          - cell "'default'" [ref=e627]:
            - generic [ref=e628]: "'default'"
        - row "CACHE_MIDDLEWARE_KEY_PREFIX '********************'" [ref=e629]:
          - cell "CACHE_MIDDLEWARE_KEY_PREFIX" [ref=e630]
          - cell "'********************'" [ref=e631]:
            - generic [ref=e632]: "'********************'"
        - row "CACHE_MIDDLEWARE_SECONDS 600" [ref=e633]:
          - cell "CACHE_MIDDLEWARE_SECONDS" [ref=e634]
          - cell "600" [ref=e635]:
            - generic [ref=e636]: "600"
        - row "CSRF_COOKIE_AGE 31449600" [ref=e637]:
          - cell "CSRF_COOKIE_AGE" [ref=e638]
          - cell "31449600" [ref=e639]:
            - generic [ref=e640]: "31449600"
        - row "CSRF_COOKIE_DOMAIN None" [ref=e641]:
          - cell "CSRF_COOKIE_DOMAIN" [ref=e642]
          - cell "None" [ref=e643]:
            - generic [ref=e644]: None
        - row "CSRF_COOKIE_HTTPONLY False" [ref=e645]:
          - cell "CSRF_COOKIE_HTTPONLY" [ref=e646]
          - cell "False" [ref=e647]:
            - generic [ref=e648]: "False"
        - row "CSRF_COOKIE_NAME 'csrftoken'" [ref=e649]:
          - cell "CSRF_COOKIE_NAME" [ref=e650]
          - cell "'csrftoken'" [ref=e651]:
            - generic [ref=e652]: "'csrftoken'"
        - row "CSRF_COOKIE_PATH '/'" [ref=e653]:
          - cell "CSRF_COOKIE_PATH" [ref=e654]
          - cell "'/'" [ref=e655]:
            - generic [ref=e656]: "'/'"
        - row "CSRF_COOKIE_SAMESITE 'Lax'" [ref=e657]:
          - cell "CSRF_COOKIE_SAMESITE" [ref=e658]
          - cell "'Lax'" [ref=e659]:
            - generic [ref=e660]: "'Lax'"
        - row "CSRF_COOKIE_SECURE False" [ref=e661]:
          - cell "CSRF_COOKIE_SECURE" [ref=e662]
          - cell "False" [ref=e663]:
            - generic [ref=e664]: "False"
        - row "CSRF_FAILURE_VIEW 'django.views.csrf.csrf_failure'" [ref=e665]:
          - cell "CSRF_FAILURE_VIEW" [ref=e666]
          - cell "'django.views.csrf.csrf_failure'" [ref=e667]:
            - generic [ref=e668]: "'django.views.csrf.csrf_failure'"
        - row "CSRF_HEADER_NAME 'HTTP_X_CSRFTOKEN'" [ref=e669]:
          - cell "CSRF_HEADER_NAME" [ref=e670]
          - cell "'HTTP_X_CSRFTOKEN'" [ref=e671]:
            - generic [ref=e672]: "'HTTP_X_CSRFTOKEN'"
        - row "CSRF_TRUSTED_ORIGINS []" [ref=e673]:
          - cell "CSRF_TRUSTED_ORIGINS" [ref=e674]
          - cell "[]" [ref=e675]:
            - generic [ref=e676]: "[]"
        - row "CSRF_USE_SESSIONS False" [ref=e677]:
          - cell "CSRF_USE_SESSIONS" [ref=e678]
          - cell "False" [ref=e679]:
            - generic [ref=e680]: "False"
        - 'row "DATABASES {''default'': {''ATOMIC_REQUESTS'': False, ''AUTOCOMMIT'': True, ''CONN_MAX_AGE'': 0, ''ENGINE'': ''django.db.backends.sqlite3'', ''HOST'': '''', ''NAME'': PosixPath(''/home/duhds4uw5648/automation_exercise/db.sqlite3''), ''OPTIONS'': {}, ''PASSWORD'': ''********************'', ''PORT'': '''', ''TEST'': {''CHARSET'': None, ''COLLATION'': None, ''MIGRATE'': True, ''MIRROR'': None, ''NAME'': None}, ''TIME_ZONE'': None, ''USER'': ''''}}" [ref=e681]':
          - cell "DATABASES" [ref=e682]
          - 'cell "{''default'': {''ATOMIC_REQUESTS'': False, ''AUTOCOMMIT'': True, ''CONN_MAX_AGE'': 0, ''ENGINE'': ''django.db.backends.sqlite3'', ''HOST'': '''', ''NAME'': PosixPath(''/home/duhds4uw5648/automation_exercise/db.sqlite3''), ''OPTIONS'': {}, ''PASSWORD'': ''********************'', ''PORT'': '''', ''TEST'': {''CHARSET'': None, ''COLLATION'': None, ''MIGRATE'': True, ''MIRROR'': None, ''NAME'': None}, ''TIME_ZONE'': None, ''USER'': ''''}}" [ref=e683]':
            - generic [ref=e684]: "{'default': {'ATOMIC_REQUESTS': False, 'AUTOCOMMIT': True, 'CONN_MAX_AGE': 0, 'ENGINE': 'django.db.backends.sqlite3', 'HOST': '', 'NAME': PosixPath('/home/duhds4uw5648/automation_exercise/db.sqlite3'), 'OPTIONS': {}, 'PASSWORD': '********************', 'PORT': '', 'TEST': {'CHARSET': None, 'COLLATION': None, 'MIGRATE': True, 'MIRROR': None, 'NAME': None}, 'TIME_ZONE': None, 'USER': ''}}"
        - row "DATABASE_ROUTERS []" [ref=e685]:
          - cell "DATABASE_ROUTERS" [ref=e686]
          - cell "[]" [ref=e687]:
            - generic [ref=e688]: "[]"
        - row "DATA_UPLOAD_MAX_MEMORY_SIZE 2621440" [ref=e689]:
          - cell "DATA_UPLOAD_MAX_MEMORY_SIZE" [ref=e690]
          - cell "2621440" [ref=e691]:
            - generic [ref=e692]: "2621440"
        - row "DATA_UPLOAD_MAX_NUMBER_FIELDS 1000" [ref=e693]:
          - cell "DATA_UPLOAD_MAX_NUMBER_FIELDS" [ref=e694]
          - cell "1000" [ref=e695]:
            - generic [ref=e696]: "1000"
        - row "DATETIME_FORMAT 'N j, Y, P'" [ref=e697]:
          - cell "DATETIME_FORMAT" [ref=e698]
          - cell "'N j, Y, P'" [ref=e699]:
            - generic [ref=e700]: "'N j, Y, P'"
        - row "DATETIME_INPUT_FORMATS ['%Y-%m-%d %H:%M:%S', '%Y-%m-%d %H:%M:%S.%f', '%Y-%m-%d %H:%M', '%m/%d/%Y %H:%M:%S', '%m/%d/%Y %H:%M:%S.%f', '%m/%d/%Y %H:%M', '%m/%d/%y %H:%M:%S', '%m/%d/%y %H:%M:%S.%f', '%m/%d/%y %H:%M']" [ref=e701]:
          - cell "DATETIME_INPUT_FORMATS" [ref=e702]
          - cell "['%Y-%m-%d %H:%M:%S', '%Y-%m-%d %H:%M:%S.%f', '%Y-%m-%d %H:%M', '%m/%d/%Y %H:%M:%S', '%m/%d/%Y %H:%M:%S.%f', '%m/%d/%Y %H:%M', '%m/%d/%y %H:%M:%S', '%m/%d/%y %H:%M:%S.%f', '%m/%d/%y %H:%M']" [ref=e703]:
            - generic [ref=e704]: "['%Y-%m-%d %H:%M:%S', '%Y-%m-%d %H:%M:%S.%f', '%Y-%m-%d %H:%M', '%m/%d/%Y %H:%M:%S', '%m/%d/%Y %H:%M:%S.%f', '%m/%d/%Y %H:%M', '%m/%d/%y %H:%M:%S', '%m/%d/%y %H:%M:%S.%f', '%m/%d/%y %H:%M']"
        - row "DATE_FORMAT 'N j, Y'" [ref=e705]:
          - cell "DATE_FORMAT" [ref=e706]
          - cell "'N j, Y'" [ref=e707]:
            - generic [ref=e708]: "'N j, Y'"
        - row "DATE_INPUT_FORMATS ['%Y-%m-%d', '%m/%d/%Y', '%m/%d/%y', '%b %d %Y', '%b %d, %Y', '%d %b %Y', '%d %b, %Y', '%B %d %Y', '%B %d, %Y', '%d %B %Y', '%d %B, %Y']" [ref=e709]:
          - cell "DATE_INPUT_FORMATS" [ref=e710]
          - cell "['%Y-%m-%d', '%m/%d/%Y', '%m/%d/%y', '%b %d %Y', '%b %d, %Y', '%d %b %Y', '%d %b, %Y', '%B %d %Y', '%B %d, %Y', '%d %B %Y', '%d %B, %Y']" [ref=e711]:
            - generic [ref=e712]: "['%Y-%m-%d', '%m/%d/%Y', '%m/%d/%y', '%b %d %Y', '%b %d, %Y', '%d %b %Y', '%d %b, %Y', '%B %d %Y', '%B %d, %Y', '%d %B %Y', '%d %B, %Y']"
        - row "DEBUG True" [ref=e713]:
          - cell "DEBUG" [ref=e714]
          - cell "True" [ref=e715]:
            - generic [ref=e716]: "True"
        - row "DEBUG_PROPAGATE_EXCEPTIONS False" [ref=e717]:
          - cell "DEBUG_PROPAGATE_EXCEPTIONS" [ref=e718]
          - cell "False" [ref=e719]:
            - generic [ref=e720]: "False"
        - row "DECIMAL_SEPARATOR '.'" [ref=e721]:
          - cell "DECIMAL_SEPARATOR" [ref=e722]
          - cell "'.'" [ref=e723]:
            - generic [ref=e724]: "'.'"
        - row "DEFAULT_AUTO_FIELD 'django.db.models.BigAutoField'" [ref=e725]:
          - cell "DEFAULT_AUTO_FIELD" [ref=e726]
          - cell "'django.db.models.BigAutoField'" [ref=e727]:
            - generic [ref=e728]: "'django.db.models.BigAutoField'"
        - row "DEFAULT_CHARSET 'utf-8'" [ref=e729]:
          - cell "DEFAULT_CHARSET" [ref=e730]
          - cell "'utf-8'" [ref=e731]:
            - generic [ref=e732]: "'utf-8'"
        - row "DEFAULT_EXCEPTION_REPORTER 'django.views.debug.ExceptionReporter'" [ref=e733]:
          - cell "DEFAULT_EXCEPTION_REPORTER" [ref=e734]
          - cell "'django.views.debug.ExceptionReporter'" [ref=e735]:
            - generic [ref=e736]: "'django.views.debug.ExceptionReporter'"
        - row "DEFAULT_EXCEPTION_REPORTER_FILTER 'django.views.debug.SafeExceptionReporterFilter'" [ref=e737]:
          - cell "DEFAULT_EXCEPTION_REPORTER_FILTER" [ref=e738]
          - cell "'django.views.debug.SafeExceptionReporterFilter'" [ref=e739]:
            - generic [ref=e740]: "'django.views.debug.SafeExceptionReporterFilter'"
        - row "DEFAULT_FILE_STORAGE 'django.core.files.storage.FileSystemStorage'" [ref=e741]:
          - cell "DEFAULT_FILE_STORAGE" [ref=e742]
          - cell "'django.core.files.storage.FileSystemStorage'" [ref=e743]:
            - generic [ref=e744]: "'django.core.files.storage.FileSystemStorage'"
        - row "DEFAULT_FROM_EMAIL 'webmaster@localhost'" [ref=e745]:
          - cell "DEFAULT_FROM_EMAIL" [ref=e746]
          - cell "'webmaster@localhost'" [ref=e747]:
            - generic [ref=e748]: "'webmaster@localhost'"
        - row "DEFAULT_HASHING_ALGORITHM 'sha256'" [ref=e749]:
          - cell "DEFAULT_HASHING_ALGORITHM" [ref=e750]
          - cell "'sha256'" [ref=e751]:
            - generic [ref=e752]: "'sha256'"
        - row "DEFAULT_INDEX_TABLESPACE ''" [ref=e753]:
          - cell "DEFAULT_INDEX_TABLESPACE" [ref=e754]
          - cell "''" [ref=e755]:
            - generic [ref=e756]: "''"
        - row "DEFAULT_TABLESPACE ''" [ref=e757]:
          - cell "DEFAULT_TABLESPACE" [ref=e758]
          - cell "''" [ref=e759]:
            - generic [ref=e760]: "''"
        - row "DISALLOWED_USER_AGENTS []" [ref=e761]:
          - cell "DISALLOWED_USER_AGENTS" [ref=e762]
          - cell "[]" [ref=e763]:
            - generic [ref=e764]: "[]"
        - row "EMAIL_BACKEND 'django.core.mail.backends.smtp.EmailBackend'" [ref=e765]:
          - cell "EMAIL_BACKEND" [ref=e766]
          - cell "'django.core.mail.backends.smtp.EmailBackend'" [ref=e767]:
            - generic [ref=e768]: "'django.core.mail.backends.smtp.EmailBackend'"
        - row "EMAIL_HOST 'localhost'" [ref=e769]:
          - cell "EMAIL_HOST" [ref=e770]
          - cell "'localhost'" [ref=e771]:
            - generic [ref=e772]: "'localhost'"
        - row "EMAIL_HOST_PASSWORD '********************'" [ref=e773]:
          - cell "EMAIL_HOST_PASSWORD" [ref=e774]
          - cell "'********************'" [ref=e775]:
            - generic [ref=e776]: "'********************'"
        - row "EMAIL_HOST_USER ''" [ref=e777]:
          - cell "EMAIL_HOST_USER" [ref=e778]
          - cell "''" [ref=e779]:
            - generic [ref=e780]: "''"
        - row "EMAIL_PORT 25" [ref=e781]:
          - cell "EMAIL_PORT" [ref=e782]
          - cell "25" [ref=e783]:
            - generic [ref=e784]: "25"
        - row "EMAIL_SSL_CERTFILE None" [ref=e785]:
          - cell "EMAIL_SSL_CERTFILE" [ref=e786]
          - cell "None" [ref=e787]:
            - generic [ref=e788]: None
        - row "EMAIL_SSL_KEYFILE '********************'" [ref=e789]:
          - cell "EMAIL_SSL_KEYFILE" [ref=e790]
          - cell "'********************'" [ref=e791]:
            - generic [ref=e792]: "'********************'"
        - row "EMAIL_SUBJECT_PREFIX '[Django] '" [ref=e793]:
          - cell "EMAIL_SUBJECT_PREFIX" [ref=e794]
          - cell "'[Django] '" [ref=e795]:
            - generic [ref=e796]: "'[Django] '"
        - row "EMAIL_TIMEOUT None" [ref=e797]:
          - cell "EMAIL_TIMEOUT" [ref=e798]
          - cell "None" [ref=e799]:
            - generic [ref=e800]: None
        - row "EMAIL_USE_LOCALTIME False" [ref=e801]:
          - cell "EMAIL_USE_LOCALTIME" [ref=e802]
          - cell "False" [ref=e803]:
            - generic [ref=e804]: "False"
        - row "EMAIL_USE_SSL False" [ref=e805]:
          - cell "EMAIL_USE_SSL" [ref=e806]
          - cell "False" [ref=e807]:
            - generic [ref=e808]: "False"
        - row "EMAIL_USE_TLS False" [ref=e809]:
          - cell "EMAIL_USE_TLS" [ref=e810]
          - cell "False" [ref=e811]:
            - generic [ref=e812]: "False"
        - row "FILE_UPLOAD_DIRECTORY_PERMISSIONS None" [ref=e813]:
          - cell "FILE_UPLOAD_DIRECTORY_PERMISSIONS" [ref=e814]
          - cell "None" [ref=e815]:
            - generic [ref=e816]: None
        - row "FILE_UPLOAD_HANDLERS ['django.core.files.uploadhandler.MemoryFileUploadHandler', 'django.core.files.uploadhandler.TemporaryFileUploadHandler']" [ref=e817]:
          - cell "FILE_UPLOAD_HANDLERS" [ref=e818]
          - cell "['django.core.files.uploadhandler.MemoryFileUploadHandler', 'django.core.files.uploadhandler.TemporaryFileUploadHandler']" [ref=e819]:
            - generic [ref=e820]: "['django.core.files.uploadhandler.MemoryFileUploadHandler', 'django.core.files.uploadhandler.TemporaryFileUploadHandler']"
        - row "FILE_UPLOAD_MAX_MEMORY_SIZE 2621440" [ref=e821]:
          - cell "FILE_UPLOAD_MAX_MEMORY_SIZE" [ref=e822]
          - cell "2621440" [ref=e823]:
            - generic [ref=e824]: "2621440"
        - row "FILE_UPLOAD_PERMISSIONS 420" [ref=e825]:
          - cell "FILE_UPLOAD_PERMISSIONS" [ref=e826]
          - cell "420" [ref=e827]:
            - generic [ref=e828]: "420"
        - row "FILE_UPLOAD_TEMP_DIR None" [ref=e829]:
          - cell "FILE_UPLOAD_TEMP_DIR" [ref=e830]
          - cell "None" [ref=e831]:
            - generic [ref=e832]: None
        - row "FIRST_DAY_OF_WEEK 0" [ref=e833]:
          - cell "FIRST_DAY_OF_WEEK" [ref=e834]
          - cell "0" [ref=e835]:
            - generic [ref=e836]: "0"
        - row "FIXTURE_DIRS []" [ref=e837]:
          - cell "FIXTURE_DIRS" [ref=e838]
          - cell "[]" [ref=e839]:
            - generic [ref=e840]: "[]"
        - row "FORCE_SCRIPT_NAME None" [ref=e841]:
          - cell "FORCE_SCRIPT_NAME" [ref=e842]
          - cell "None" [ref=e843]:
            - generic [ref=e844]: None
        - row "FORMAT_MODULE_PATH None" [ref=e845]:
          - cell "FORMAT_MODULE_PATH" [ref=e846]
          - cell "None" [ref=e847]:
            - generic [ref=e848]: None
        - row "FORM_RENDERER 'django.forms.renderers.DjangoTemplates'" [ref=e849]:
          - cell "FORM_RENDERER" [ref=e850]
          - cell "'django.forms.renderers.DjangoTemplates'" [ref=e851]:
            - generic [ref=e852]: "'django.forms.renderers.DjangoTemplates'"
        - row "IGNORABLE_404_URLS []" [ref=e853]:
          - cell "IGNORABLE_404_URLS" [ref=e854]
          - cell "[]" [ref=e855]:
            - generic [ref=e856]: "[]"
        - row "INSTALLED_APPS ['django.contrib.admin', 'django.contrib.auth', 'django.contrib.contenttypes', 'django.contrib.sessions', 'django.contrib.messages', 'django.contrib.staticfiles', 'website', 'apis', 'rest_framework']" [ref=e857]:
          - cell "INSTALLED_APPS" [ref=e858]
          - cell "['django.contrib.admin', 'django.contrib.auth', 'django.contrib.contenttypes', 'django.contrib.sessions', 'django.contrib.messages', 'django.contrib.staticfiles', 'website', 'apis', 'rest_framework']" [ref=e859]:
            - generic [ref=e860]: "['django.contrib.admin', 'django.contrib.auth', 'django.contrib.contenttypes', 'django.contrib.sessions', 'django.contrib.messages', 'django.contrib.staticfiles', 'website', 'apis', 'rest_framework']"
        - row "INTERNAL_IPS []" [ref=e861]:
          - cell "INTERNAL_IPS" [ref=e862]
          - cell "[]" [ref=e863]:
            - generic [ref=e864]: "[]"
        - row [ref=e865]:
          - cell "LANGUAGES" [ref=e866]
          - cell [ref=e867]:
            - generic [ref=e868]: "[('af', 'Afrikaans'), ('ar', 'Arabic'), ('ar-dz', 'Algerian Arabic'), ('ast', 'Asturian'), ('az', 'Azerbaijani'), ('bg', 'Bulgarian'), ('be', 'Belarusian'), ('bn', 'Bengali'), ('br', 'Breton'), ('bs', 'Bosnian'), ('ca', 'Catalan'), ('cs', 'Czech'), ('cy', 'Welsh'), ('da', 'Danish'), ('de', 'German'), ('dsb', 'Lower Sorbian'), ('el', 'Greek'), ('en', 'English'), ('en-au', 'Australian English'), ('en-gb', 'British English'), ('eo', 'Esperanto'), ('es', 'Spanish'), ('es-ar', 'Argentinian Spanish'), ('es-co', 'Colombian Spanish'), ('es-mx', 'Mexican Spanish'), ('es-ni', 'Nicaraguan Spanish'), ('es-ve', 'Venezuelan Spanish'), ('et', 'Estonian'), ('eu', 'Basque'), ('fa', 'Persian'), ('fi', 'Finnish'), ('fr', 'French'), ('fy', 'Frisian'), ('ga', 'Irish'), ('gd', 'Scottish Gaelic'), ('gl', 'Galician'), ('he', 'Hebrew'), ('hi', 'Hindi'), ('hr', 'Croatian'), ('hsb', 'Upper Sorbian'), ('hu', 'Hungarian'), ('hy', 'Armenian'), ('ia', 'Interlingua'), ('id', 'Indonesian'), ('ig', 'Igbo'), ('io', 'Ido'), ('is', 'Icelandic'), ('it', 'Italian'), ('ja', 'Japanese'), ('ka', 'Georgian'), ('kab', 'Kabyle'), ('kk', 'Kazakh'), ('km', 'Khmer'), ('kn', 'Kannada'), ('ko', 'Korean'), ('ky', 'Kyrgyz'), ('lb', 'Luxembourgish'), ('lt', 'Lithuanian'), ('lv', 'Latvian'), ('mk', 'Macedonian'), ('ml', 'Malayalam'), ('mn', 'Mongolian'), ('mr', 'Marathi'), ('my', 'Burmese'), ('nb', 'Norwegian Bokmål'), ('ne', 'Nepali'), ('nl', 'Dutch'), ('nn', 'Norwegian Nynorsk'), ('os', 'Ossetic'), ('pa', 'Punjabi'), ('pl', 'Polish'), ('pt', 'Portuguese'), ('pt-br', 'Brazilian Portuguese'), ('ro', 'Romanian'), ('ru', 'Russian'), ('sk', 'Slovak'), ('sl', 'Slovenian'), ('sq', 'Albanian'), ('sr', 'Serbian'), ('sr-latn', 'Serbian Latin'), ('sv', 'Swedish'), ('sw', 'Swahili'), ('ta', 'Tamil'), ('te', 'Telugu'), ('tg', 'Tajik'), ('th', 'Thai'), ('tk', 'Turkmen'), ('tr', 'Turkish'), ('tt', 'Tatar'), ('udm', 'Udmurt'), ('uk', 'Ukrainian'), ('ur', 'Urdu'), ('uz', 'Uzbek'), ('vi', 'Vietnamese'), ('zh-hans', 'Simplified Chinese'), ('zh-hant', 'Traditional Chinese')]"
        - row "LANGUAGES_BIDI ['he', 'ar', 'ar-dz', 'fa', 'ur']" [ref=e869]:
          - cell "LANGUAGES_BIDI" [ref=e870]
          - cell "['he', 'ar', 'ar-dz', 'fa', 'ur']" [ref=e871]:
            - generic [ref=e872]: "['he', 'ar', 'ar-dz', 'fa', 'ur']"
        - row "LANGUAGE_CODE 'en-us'" [ref=e873]:
          - cell "LANGUAGE_CODE" [ref=e874]
          - cell "'en-us'" [ref=e875]:
            - generic [ref=e876]: "'en-us'"
        - row "LANGUAGE_COOKIE_AGE None" [ref=e877]:
          - cell "LANGUAGE_COOKIE_AGE" [ref=e878]
          - cell "None" [ref=e879]:
            - generic [ref=e880]: None
        - row "LANGUAGE_COOKIE_DOMAIN None" [ref=e881]:
          - cell "LANGUAGE_COOKIE_DOMAIN" [ref=e882]
          - cell "None" [ref=e883]:
            - generic [ref=e884]: None
        - row "LANGUAGE_COOKIE_HTTPONLY False" [ref=e885]:
          - cell "LANGUAGE_COOKIE_HTTPONLY" [ref=e886]
          - cell "False" [ref=e887]:
            - generic [ref=e888]: "False"
        - row "LANGUAGE_COOKIE_NAME 'django_language'" [ref=e889]:
          - cell "LANGUAGE_COOKIE_NAME" [ref=e890]
          - cell "'django_language'" [ref=e891]:
            - generic [ref=e892]: "'django_language'"
        - row "LANGUAGE_COOKIE_PATH '/'" [ref=e893]:
          - cell "LANGUAGE_COOKIE_PATH" [ref=e894]
          - cell "'/'" [ref=e895]:
            - generic [ref=e896]: "'/'"
        - row "LANGUAGE_COOKIE_SAMESITE None" [ref=e897]:
          - cell "LANGUAGE_COOKIE_SAMESITE" [ref=e898]
          - cell "None" [ref=e899]:
            - generic [ref=e900]: None
        - row "LANGUAGE_COOKIE_SECURE False" [ref=e901]:
          - cell "LANGUAGE_COOKIE_SECURE" [ref=e902]
          - cell "False" [ref=e903]:
            - generic [ref=e904]: "False"
        - row "LOCALE_PATHS []" [ref=e905]:
          - cell "LOCALE_PATHS" [ref=e906]
          - cell "[]" [ref=e907]:
            - generic [ref=e908]: "[]"
        - 'row "LOGGING {}" [ref=e909]':
          - cell "LOGGING" [ref=e910]
          - 'cell "{}" [ref=e911]':
            - generic [ref=e912]: "{}"
        - row "LOGGING_CONFIG 'logging.config.dictConfig'" [ref=e913]:
          - cell "LOGGING_CONFIG" [ref=e914]
          - cell "'logging.config.dictConfig'" [ref=e915]:
            - generic [ref=e916]: "'logging.config.dictConfig'"
        - row "LOGIN_REDIRECT_URL '/accounts/profile/'" [ref=e917]:
          - cell "LOGIN_REDIRECT_URL" [ref=e918]
          - cell "'/accounts/profile/'" [ref=e919]:
            - generic [ref=e920]: "'/accounts/profile/'"
        - row "LOGIN_URL '/accounts/login/'" [ref=e921]:
          - cell "LOGIN_URL" [ref=e922]
          - cell "'/accounts/login/'" [ref=e923]:
            - generic [ref=e924]: "'/accounts/login/'"
        - row "LOGOUT_REDIRECT_URL None" [ref=e925]:
          - cell "LOGOUT_REDIRECT_URL" [ref=e926]
          - cell "None" [ref=e927]:
            - generic [ref=e928]: None
        - row "MANAGERS []" [ref=e929]:
          - cell "MANAGERS" [ref=e930]
          - cell "[]" [ref=e931]:
            - generic [ref=e932]: "[]"
        - row "MEDIA_ROOT ''" [ref=e933]:
          - cell "MEDIA_ROOT" [ref=e934]
          - cell "''" [ref=e935]:
            - generic [ref=e936]: "''"
        - row "MEDIA_URL '/'" [ref=e937]:
          - cell "MEDIA_URL" [ref=e938]
          - cell "'/'" [ref=e939]:
            - generic [ref=e940]: "'/'"
        - row "MESSAGE_STORAGE 'django.contrib.messages.storage.fallback.FallbackStorage'" [ref=e941]:
          - cell "MESSAGE_STORAGE" [ref=e942]
          - cell "'django.contrib.messages.storage.fallback.FallbackStorage'" [ref=e943]:
            - generic [ref=e944]: "'django.contrib.messages.storage.fallback.FallbackStorage'"
        - row "MIDDLEWARE ['django.middleware.security.SecurityMiddleware', 'django.contrib.sessions.middleware.SessionMiddleware', 'django.middleware.common.CommonMiddleware', 'django.middleware.csrf.CsrfViewMiddleware', 'django.contrib.auth.middleware.AuthenticationMiddleware', 'django.contrib.messages.middleware.MessageMiddleware', 'django.middleware.clickjacking.XFrameOptionsMiddleware']" [ref=e945]:
          - cell "MIDDLEWARE" [ref=e946]
          - cell "['django.middleware.security.SecurityMiddleware', 'django.contrib.sessions.middleware.SessionMiddleware', 'django.middleware.common.CommonMiddleware', 'django.middleware.csrf.CsrfViewMiddleware', 'django.contrib.auth.middleware.AuthenticationMiddleware', 'django.contrib.messages.middleware.MessageMiddleware', 'django.middleware.clickjacking.XFrameOptionsMiddleware']" [ref=e947]:
            - generic [ref=e948]: "['django.middleware.security.SecurityMiddleware', 'django.contrib.sessions.middleware.SessionMiddleware', 'django.middleware.common.CommonMiddleware', 'django.middleware.csrf.CsrfViewMiddleware', 'django.contrib.auth.middleware.AuthenticationMiddleware', 'django.contrib.messages.middleware.MessageMiddleware', 'django.middleware.clickjacking.XFrameOptionsMiddleware']"
        - 'row "MIGRATION_MODULES {}" [ref=e949]':
          - cell "MIGRATION_MODULES" [ref=e950]
          - 'cell "{}" [ref=e951]':
            - generic [ref=e952]: "{}"
        - row "MONTH_DAY_FORMAT 'F j'" [ref=e953]:
          - cell "MONTH_DAY_FORMAT" [ref=e954]
          - cell "'F j'" [ref=e955]:
            - generic [ref=e956]: "'F j'"
        - row "NUMBER_GROUPING 0" [ref=e957]:
          - cell "NUMBER_GROUPING" [ref=e958]
          - cell "0" [ref=e959]:
            - generic [ref=e960]: "0"
        - row "PASSWORD_HASHERS '********************'" [ref=e961]:
          - cell "PASSWORD_HASHERS" [ref=e962]
          - cell "'********************'" [ref=e963]:
            - generic [ref=e964]: "'********************'"
        - row "PASSWORD_RESET_TIMEOUT '********************'" [ref=e965]:
          - cell "PASSWORD_RESET_TIMEOUT" [ref=e966]
          - cell "'********************'" [ref=e967]:
            - generic [ref=e968]: "'********************'"
        - row "PASSWORD_RESET_TIMEOUT_DAYS '********************'" [ref=e969]:
          - cell "PASSWORD_RESET_TIMEOUT_DAYS" [ref=e970]
          - cell "'********************'" [ref=e971]:
            - generic [ref=e972]: "'********************'"
        - row "PREPEND_WWW False" [ref=e973]:
          - cell "PREPEND_WWW" [ref=e974]
          - cell "False" [ref=e975]:
            - generic [ref=e976]: "False"
        - row "ROOT_URLCONF 'automation_exercise.urls'" [ref=e977]:
          - cell "ROOT_URLCONF" [ref=e978]
          - cell "'automation_exercise.urls'" [ref=e979]:
            - generic [ref=e980]: "'automation_exercise.urls'"
        - row "SECRET_KEY '********************'" [ref=e981]:
          - cell "SECRET_KEY" [ref=e982]
          - cell "'********************'" [ref=e983]:
            - generic [ref=e984]: "'********************'"
        - row "SECURE_BROWSER_XSS_FILTER False" [ref=e985]:
          - cell "SECURE_BROWSER_XSS_FILTER" [ref=e986]
          - cell "False" [ref=e987]:
            - generic [ref=e988]: "False"
        - row "SECURE_CONTENT_TYPE_NOSNIFF True" [ref=e989]:
          - cell "SECURE_CONTENT_TYPE_NOSNIFF" [ref=e990]
          - cell "True" [ref=e991]:
            - generic [ref=e992]: "True"
        - row "SECURE_HSTS_INCLUDE_SUBDOMAINS False" [ref=e993]:
          - cell "SECURE_HSTS_INCLUDE_SUBDOMAINS" [ref=e994]
          - cell "False" [ref=e995]:
            - generic [ref=e996]: "False"
        - row "SECURE_HSTS_PRELOAD False" [ref=e997]:
          - cell "SECURE_HSTS_PRELOAD" [ref=e998]
          - cell "False" [ref=e999]:
            - generic [ref=e1000]: "False"
        - row "SECURE_HSTS_SECONDS 0" [ref=e1001]:
          - cell "SECURE_HSTS_SECONDS" [ref=e1002]
          - cell "0" [ref=e1003]:
            - generic [ref=e1004]: "0"
        - row "SECURE_PROXY_SSL_HEADER None" [ref=e1005]:
          - cell "SECURE_PROXY_SSL_HEADER" [ref=e1006]
          - cell "None" [ref=e1007]:
            - generic [ref=e1008]: None
        - row "SECURE_REDIRECT_EXEMPT []" [ref=e1009]:
          - cell "SECURE_REDIRECT_EXEMPT" [ref=e1010]
          - cell "[]" [ref=e1011]:
            - generic [ref=e1012]: "[]"
        - row "SECURE_REFERRER_POLICY 'same-origin'" [ref=e1013]:
          - cell "SECURE_REFERRER_POLICY" [ref=e1014]
          - cell "'same-origin'" [ref=e1015]:
            - generic [ref=e1016]: "'same-origin'"
        - row "SECURE_SSL_HOST None" [ref=e1017]:
          - cell "SECURE_SSL_HOST" [ref=e1018]
          - cell "None" [ref=e1019]:
            - generic [ref=e1020]: None
        - row "SECURE_SSL_REDIRECT False" [ref=e1021]:
          - cell "SECURE_SSL_REDIRECT" [ref=e1022]
          - cell "False" [ref=e1023]:
            - generic [ref=e1024]: "False"
        - row "SERVER_EMAIL 'root@localhost'" [ref=e1025]:
          - cell "SERVER_EMAIL" [ref=e1026]
          - cell "'root@localhost'" [ref=e1027]:
            - generic [ref=e1028]: "'root@localhost'"
        - row "SESSION_CACHE_ALIAS 'default'" [ref=e1029]:
          - cell "SESSION_CACHE_ALIAS" [ref=e1030]
          - cell "'default'" [ref=e1031]:
            - generic [ref=e1032]: "'default'"
        - row "SESSION_COOKIE_AGE 1209600" [ref=e1033]:
          - cell "SESSION_COOKIE_AGE" [ref=e1034]
          - cell "1209600" [ref=e1035]:
            - generic [ref=e1036]: "1209600"
        - row "SESSION_COOKIE_DOMAIN None" [ref=e1037]:
          - cell "SESSION_COOKIE_DOMAIN" [ref=e1038]
          - cell "None" [ref=e1039]:
            - generic [ref=e1040]: None
        - row "SESSION_COOKIE_HTTPONLY True" [ref=e1041]:
          - cell "SESSION_COOKIE_HTTPONLY" [ref=e1042]
          - cell "True" [ref=e1043]:
            - generic [ref=e1044]: "True"
        - row "SESSION_COOKIE_NAME 'sessionid'" [ref=e1045]:
          - cell "SESSION_COOKIE_NAME" [ref=e1046]
          - cell "'sessionid'" [ref=e1047]:
            - generic [ref=e1048]: "'sessionid'"
        - row "SESSION_COOKIE_PATH '/'" [ref=e1049]:
          - cell "SESSION_COOKIE_PATH" [ref=e1050]
          - cell "'/'" [ref=e1051]:
            - generic [ref=e1052]: "'/'"
        - row "SESSION_COOKIE_SAMESITE 'Lax'" [ref=e1053]:
          - cell "SESSION_COOKIE_SAMESITE" [ref=e1054]
          - cell "'Lax'" [ref=e1055]:
            - generic [ref=e1056]: "'Lax'"
        - row "SESSION_COOKIE_SECURE False" [ref=e1057]:
          - cell "SESSION_COOKIE_SECURE" [ref=e1058]
          - cell "False" [ref=e1059]:
            - generic [ref=e1060]: "False"
        - row "SESSION_ENGINE 'django.contrib.sessions.backends.db'" [ref=e1061]:
          - cell "SESSION_ENGINE" [ref=e1062]
          - cell "'django.contrib.sessions.backends.db'" [ref=e1063]:
            - generic [ref=e1064]: "'django.contrib.sessions.backends.db'"
        - row "SESSION_EXPIRE_AT_BROWSER_CLOSE False" [ref=e1065]:
          - cell "SESSION_EXPIRE_AT_BROWSER_CLOSE" [ref=e1066]
          - cell "False" [ref=e1067]:
            - generic [ref=e1068]: "False"
        - row "SESSION_FILE_PATH None" [ref=e1069]:
          - cell "SESSION_FILE_PATH" [ref=e1070]
          - cell "None" [ref=e1071]:
            - generic [ref=e1072]: None
        - row "SESSION_SAVE_EVERY_REQUEST False" [ref=e1073]:
          - cell "SESSION_SAVE_EVERY_REQUEST" [ref=e1074]
          - cell "False" [ref=e1075]:
            - generic [ref=e1076]: "False"
        - row "SESSION_SERIALIZER 'django.contrib.sessions.serializers.JSONSerializer'" [ref=e1077]:
          - cell "SESSION_SERIALIZER" [ref=e1078]
          - cell "'django.contrib.sessions.serializers.JSONSerializer'" [ref=e1079]:
            - generic [ref=e1080]: "'django.contrib.sessions.serializers.JSONSerializer'"
        - row "SETTINGS_MODULE 'automation_exercise.settings'" [ref=e1081]:
          - cell "SETTINGS_MODULE" [ref=e1082]
          - cell "'automation_exercise.settings'" [ref=e1083]:
            - generic [ref=e1084]: "'automation_exercise.settings'"
        - row "SHORT_DATETIME_FORMAT 'm/d/Y P'" [ref=e1085]:
          - cell "SHORT_DATETIME_FORMAT" [ref=e1086]
          - cell "'m/d/Y P'" [ref=e1087]:
            - generic [ref=e1088]: "'m/d/Y P'"
        - row "SHORT_DATE_FORMAT 'm/d/Y'" [ref=e1089]:
          - cell "SHORT_DATE_FORMAT" [ref=e1090]
          - cell "'m/d/Y'" [ref=e1091]:
            - generic [ref=e1092]: "'m/d/Y'"
        - row "SIGNING_BACKEND 'django.core.signing.TimestampSigner'" [ref=e1093]:
          - cell "SIGNING_BACKEND" [ref=e1094]
          - cell "'django.core.signing.TimestampSigner'" [ref=e1095]:
            - generic [ref=e1096]: "'django.core.signing.TimestampSigner'"
        - row "SILENCED_SYSTEM_CHECKS []" [ref=e1097]:
          - cell "SILENCED_SYSTEM_CHECKS" [ref=e1098]
          - cell "[]" [ref=e1099]:
            - generic [ref=e1100]: "[]"
        - row "STATICFILES_DIRS []" [ref=e1101]:
          - cell "STATICFILES_DIRS" [ref=e1102]
          - cell "[]" [ref=e1103]:
            - generic [ref=e1104]: "[]"
        - row "STATICFILES_FINDERS ['django.contrib.staticfiles.finders.FileSystemFinder', 'django.contrib.staticfiles.finders.AppDirectoriesFinder']" [ref=e1105]:
          - cell "STATICFILES_FINDERS" [ref=e1106]
          - cell "['django.contrib.staticfiles.finders.FileSystemFinder', 'django.contrib.staticfiles.finders.AppDirectoriesFinder']" [ref=e1107]:
            - generic [ref=e1108]: "['django.contrib.staticfiles.finders.FileSystemFinder', 'django.contrib.staticfiles.finders.AppDirectoriesFinder']"
        - row "STATICFILES_STORAGE 'django.contrib.staticfiles.storage.StaticFilesStorage'" [ref=e1109]:
          - cell "STATICFILES_STORAGE" [ref=e1110]
          - cell "'django.contrib.staticfiles.storage.StaticFilesStorage'" [ref=e1111]:
            - generic [ref=e1112]: "'django.contrib.staticfiles.storage.StaticFilesStorage'"
        - row "STATIC_ROOT '/home/duhds4uw5648/automation_exercise/static'" [ref=e1113]:
          - cell "STATIC_ROOT" [ref=e1114]
          - cell "'/home/duhds4uw5648/automation_exercise/static'" [ref=e1115]:
            - generic [ref=e1116]: "'/home/duhds4uw5648/automation_exercise/static'"
        - row "STATIC_URL '/static/'" [ref=e1117]:
          - cell "STATIC_URL" [ref=e1118]
          - cell "'/static/'" [ref=e1119]:
            - generic [ref=e1120]: "'/static/'"
        - 'row "TEMPLATES [{''APP_DIRS'': True, ''BACKEND'': ''django.template.backends.django.DjangoTemplates'', ''DIRS'': [], ''OPTIONS'': {''context_processors'': [''django.template.context_processors.debug'', ''django.template.context_processors.request'', ''django.contrib.auth.context_processors.auth'', ''django.contrib.messages.context_processors.messages'']}}]" [ref=e1121]':
          - cell "TEMPLATES" [ref=e1122]
          - 'cell "[{''APP_DIRS'': True, ''BACKEND'': ''django.template.backends.django.DjangoTemplates'', ''DIRS'': [], ''OPTIONS'': {''context_processors'': [''django.template.context_processors.debug'', ''django.template.context_processors.request'', ''django.contrib.auth.context_processors.auth'', ''django.contrib.messages.context_processors.messages'']}}]" [ref=e1123]':
            - generic [ref=e1124]: "[{'APP_DIRS': True, 'BACKEND': 'django.template.backends.django.DjangoTemplates', 'DIRS': [], 'OPTIONS': {'context_processors': ['django.template.context_processors.debug', 'django.template.context_processors.request', 'django.contrib.auth.context_processors.auth', 'django.contrib.messages.context_processors.messages']}}]"
        - row "TEST_NON_SERIALIZED_APPS []" [ref=e1125]:
          - cell "TEST_NON_SERIALIZED_APPS" [ref=e1126]
          - cell "[]" [ref=e1127]:
            - generic [ref=e1128]: "[]"
        - row "TEST_RUNNER 'django.test.runner.DiscoverRunner'" [ref=e1129]:
          - cell "TEST_RUNNER" [ref=e1130]
          - cell "'django.test.runner.DiscoverRunner'" [ref=e1131]:
            - generic [ref=e1132]: "'django.test.runner.DiscoverRunner'"
        - row "THOUSAND_SEPARATOR ','" [ref=e1133]:
          - cell "THOUSAND_SEPARATOR" [ref=e1134]
          - cell "','" [ref=e1135]:
            - generic [ref=e1136]: "','"
        - row "TIME_FORMAT 'P'" [ref=e1137]:
          - cell "TIME_FORMAT" [ref=e1138]
          - cell "'P'" [ref=e1139]:
            - generic [ref=e1140]: "'P'"
        - row "TIME_INPUT_FORMATS ['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']" [ref=e1141]:
          - cell "TIME_INPUT_FORMATS" [ref=e1142]
          - cell "['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']" [ref=e1143]:
            - generic [ref=e1144]: "['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']"
        - row "TIME_ZONE 'Asia/Kolkata'" [ref=e1145]:
          - cell "TIME_ZONE" [ref=e1146]
          - cell "'Asia/Kolkata'" [ref=e1147]:
            - generic [ref=e1148]: "'Asia/Kolkata'"
        - row "USE_I18N True" [ref=e1149]:
          - cell "USE_I18N" [ref=e1150]
          - cell "True" [ref=e1151]:
            - generic [ref=e1152]: "True"
        - row "USE_L10N True" [ref=e1153]:
          - cell "USE_L10N" [ref=e1154]
          - cell "True" [ref=e1155]:
            - generic [ref=e1156]: "True"
        - row "USE_THOUSAND_SEPARATOR False" [ref=e1157]:
          - cell "USE_THOUSAND_SEPARATOR" [ref=e1158]
          - cell "False" [ref=e1159]:
            - generic [ref=e1160]: "False"
        - row "USE_TZ True" [ref=e1161]:
          - cell "USE_TZ" [ref=e1162]
          - cell "True" [ref=e1163]:
            - generic [ref=e1164]: "True"
        - row "USE_X_FORWARDED_HOST False" [ref=e1165]:
          - cell "USE_X_FORWARDED_HOST" [ref=e1166]
          - cell "False" [ref=e1167]:
            - generic [ref=e1168]: "False"
        - row "USE_X_FORWARDED_PORT False" [ref=e1169]:
          - cell "USE_X_FORWARDED_PORT" [ref=e1170]
          - cell "False" [ref=e1171]:
            - generic [ref=e1172]: "False"
        - row "WSGI_APPLICATION 'automation_exercise.wsgi.application'" [ref=e1173]:
          - cell "WSGI_APPLICATION" [ref=e1174]
          - cell "'automation_exercise.wsgi.application'" [ref=e1175]:
            - generic [ref=e1176]: "'automation_exercise.wsgi.application'"
        - row "X_FRAME_OPTIONS 'DENY'" [ref=e1177]:
          - cell "X_FRAME_OPTIONS" [ref=e1178]
          - cell "'DENY'" [ref=e1179]:
            - generic [ref=e1180]: "'DENY'"
        - row "YEAR_MONTH_FORMAT 'F Y'" [ref=e1181]:
          - cell "YEAR_MONTH_FORMAT" [ref=e1182]
          - cell "'F Y'" [ref=e1183]:
            - generic [ref=e1184]: "'F Y'"
  - paragraph [ref=e1186]:
    - text: You’re seeing this error because you have
    - code [ref=e1187]: DEBUG = True
    - text: in your Django settings file. Change that to
    - code [ref=e1188]: "False"
    - text: ", and Django will display a standard page generated by the handler for this status code."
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
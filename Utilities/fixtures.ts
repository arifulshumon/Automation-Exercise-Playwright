import { test as base } from "@playwright/test";
import { Utils } from "./utils";
import { AjaxForm } from "../Pom/Automation/Ajaxform";
import { CheckBox } from "../Pom/Automation/checkbox";
import { RegistrationUser, LoginUser } from "../Pom/Automation/Auth";
import { ContactUs } from "../Pom/Automation/Menu";
import { Products } from "../Pom/Automation/Products";
import { CartAndOrder } from "../Pom/Automation/Cart&order";
import { Order } from "../Pom/Automation/Order";

type TestFixtures = {
  runner: Utils;
  ajaxform: AjaxForm;
  checkbox: CheckBox;
  register: RegistrationUser;
  login: LoginUser;
  contactus: ContactUs;
  product: Products;
  cartAndOrder: CartAndOrder;
  order: Order;
};

export const test = base.extend<TestFixtures>({
  runner: async ({ page }, use) => {
    await use(new Utils(page));
  },

  ajaxform: async ({ page }, use) => {
    await use(new AjaxForm(page));
  },

  checkbox: async ({ page }, use) => {
    await use(new CheckBox(page));
  },

  register: async ({ page }, use) => {
    await use(new RegistrationUser(page));
  },
  
  login: async ({ page }, use) => {
    await use(new LoginUser(page));
  },
  
  contactus: async ({ page }, use) => {
    await use(new ContactUs(page));
  },
  product: async ({ page }, use) => {
    await use(new Products(page));
  },
  cartAndOrder: async ({ page }, use) => {
    await use(new CartAndOrder(page));
  },

  order: async ({ page }, use) => {
    await use(new Order(page));
  }

});
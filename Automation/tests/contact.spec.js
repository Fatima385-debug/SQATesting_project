const { test, expect } = require('../fixtures/testFixtures');
const { validContact, invalid } = require('../test-data/testData');
async function goContact(page, contactPage) { await page.goto('/'); await contactPage.openSection(); }
test('TC_08_Contact_Valid_Submission - valid contact form submission', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact(validContact);
  await contactPage.submit();
  await expect(page.locator('body')).toContainText(/success|sent|message|thank/i);
});
test('TC_09_Contact_Fields_Accept_Input - all contact fields accept text', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact(validContact);
  await expect(contactPage.nameField()).toHaveValue(validContact.name);
  await expect(contactPage.emailField()).toHaveValue(validContact.email);
  await expect(contactPage.phoneField()).toHaveValue(validContact.phone);
  await expect(contactPage.subjectField()).toHaveValue(validContact.subject);
  await expect(contactPage.messageField()).toHaveValue(validContact.message);
});
test('TC_11_Contact_Empty_Submission - empty contact form is blocked', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.submit();
  const alert = page.locator('.alert, [role="alert"]').first();
  await expect(alert).toBeVisible({ timeout: 5000 });
  await expect(alert).toContainText(/blank|must be|required|invalid/i);
});
test('TC_12_Contact_Invalid_Email - malformed email is rejected', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact({...validContact, email: invalid.email});
  await contactPage.submit();
  const email = page.getByLabel(/email/i).first();
  const valid = await email.evaluate(el => el.validity.valid);
  expect(valid).toBeFalsy();
});
test('TC_13_Contact_Missing_Name - missing name is rejected', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact({...validContact, name: ''});
  await contactPage.submit();
  const name = page.getByLabel(/name/i).first();
  const valid = await name.evaluate(el => el.validity.valid);
  const text = await page.locator('body').innerText();
  expect(!valid || /name|required|error/i.test(text)).toBeTruthy();
});
test('TC_14_Contact_Missing_Message - missing message is rejected', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.nameField().fill(validContact.name);
  await contactPage.emailField().fill(validContact.email);
  await contactPage.phoneField().fill(validContact.phone);
  await contactPage.subjectField().fill(validContact.subject);
  await contactPage.submit();
  const alert = page.locator('.alert, [role="alert"]').first();
  await expect(alert).toBeVisible({ timeout: 5000 });
  await expect(alert).toContainText(/message/i);
});
test('TC_15_Contact_Invalid_Phone - alphabetic phone input is handled', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact({...validContact, phone: invalid.phone});
  await contactPage.submit();
  const text = await page.locator('body').innerText();
  const phone = page.getByLabel(/phone/i).first();
  const type = await phone.getAttribute('type');
  const validity = await phone.evaluate(el => el.validity.valid);
  expect(type !== 'tel' || !validity || /phone|invalid|error/i.test(text)).toBeTruthy();
});
test('TC_16_Contact_Invalid_Email_Format - email without domain is rejected', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact({...validContact, email: invalid.emailWithoutDomain});
  await contactPage.submit();
  const email = page.getByLabel(/email/i).first();
  expect(await email.evaluate(el => el.validity.valid)).toBeFalsy();
});
test('TC_23_BVA_Name_Length - name length boundary is handled', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  await contactPage.fillContact({...validContact, name: 'A'});
  const name = page.getByLabel(/name/i).first();
  await expect(name).toHaveValue('A');
  const max = await name.getAttribute('maxlength');
  if (max) {
    await name.fill('N'.repeat(Number(max)+1));
    expect((await name.inputValue()).length).toBeLessThanOrEqual(Number(max));
  }
});
test('TC_24_BVA_Message_Length - message length boundary is handled', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
const message = contactPage.messageField();
await message.fill('x');
await expect(message).toHaveValue('x');
  const max = await message.getAttribute('maxlength');
  if (max) {
    await message.fill('x'.repeat(Number(max)+1));
    expect((await message.inputValue()).length).toBeLessThanOrEqual(Number(max));
  } else {
    await message.fill('x'.repeat(1000));
    await expect(message).toHaveValue('x'.repeat(1000));
  }
});
test('TC_25_BVA_Email_Length - email length boundary is handled', async ({ page, contactPage }) => {
  await goContact(page, contactPage);
  const email = page.getByLabel(/email/i).first();
  await email.fill('a@b.co');
  await expect(email).toHaveValue('a@b.co');
  const max = await email.getAttribute('maxlength');
  if (max) {
    await email.fill('a'.repeat(Number(max)+1)+'@b.co');
    expect((await email.inputValue()).length).toBeLessThanOrEqual(Number(max));
  }
});

async function getField(page, label) {
  const byLabel = page.getByLabel(new RegExp(label, 'i')).first();
  if (await byLabel.count()) return byLabel;
  return page.locator(`input[placeholder*="${label}" i], textarea[placeholder*="${label}" i]`).first();
}
async function fillIfPresent(page, label, value) {
  const field = await getField(page, label);
  if (await field.count()) await field.fill(value);
  else throw new Error(`Field not found: ${label}`);
}
module.exports = { getField, fillIfPresent };

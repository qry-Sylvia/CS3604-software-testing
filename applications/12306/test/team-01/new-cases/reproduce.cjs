/* Run against a fresh, local copy of the course application. See README.md. */
const { chromium, expect } = require('playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const origin = new URL(process.argv[2] || 'http://127.0.0.1:3000');
if (!['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname)) {
  throw new Error('Please start a fresh local course instance.');
}
const evidence = process.argv[3] || 'run-evidence';
const cases = [];
const test = (id, run) => cases.push({ id, run });
const role = (p, kind, name) => p.getByRole(kind, {name, exact:true});
const button = (p, name) => role(p, 'button', name);
const trip = '2026-07-22';
async function login(p, user) {
  await p.goto('/#/login');
  await p.getByPlaceholder('Email/Username/Mobile number').fill(user);
  await p.getByPlaceholder('Password', {exact:true}).fill('Password123!');
  await button(p, 'LOGIN').click();
  await role(p, 'link', 'Sign Out').waitFor();
}
async function openTrain(p, train) {
  await p.goto('/#/results?from=Shanghai&to=Beijing&date='+trip);
  await button(p.getByRole('row').filter({has:p.getByText(train,{exact:true})}), 'Book').click();
  await role(p, 'region', 'Train Information').waitFor();
}
async function makeOrder(p, passenger, seat) {
  await role(p, 'checkbox', passenger).check();
  await role(p, 'combobox', 'Ticket class').selectOption({label:seat});
  await button(p,'Place order').click();
  await button(p.getByRole('dialog'),'Confirm').click();
  await role(p,'region','Order details').waitFor();
}
const snap = (p, name) => p.screenshot({path:path.join(evidence,name+'.png')});
test('08', async p => {
  await p.goto('/');
  await p.getByLabel('Date',{exact:true}).click();
  const picker = role(p,'dialog','Date picker');
  const date = button(picker,'2026-07-21');
  const dateBox = await date.boundingBox();
  const center = dateBox.x + dateBox.width/2;
  const weekday = await picker.locator('.date-week span').evaluateAll((spans,x) =>
    spans.find(el=>{const r=el.getBoundingClientRect();return r.left<=x && x<r.right;})?.textContent,center);
  const expected = new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'UTC'}).format(new Date('2026-07-21T12:00:00Z'));
  await snap(p,'08-calendar');
  return {expected,actual:weekday};
});
test('09', async p => {
  await login(p,'booking_edit_user');
  await p.goto('/#/personal/passengers');
  await p.getByText('P20261147',{exact:true}).waitFor();
  const actual = await p.locator('tbody tr[data-passport]').evaluateAll(rows=>rows.map(r=>r.dataset.passport));
  await snap(p,'09-first-login');
  return {expected:['P20261147'],actual};
});
test('10', async p => {
  const user = 'orders_unpaid_user';
  await login(p,user);
  await openTrain(p,'G1001');
  await makeOrder(p,user,'Standing ticket');
  const expected = await p.locator('.order-details .station-block strong').allTextContents();
  const orderNumber = await p.locator('.payment-lines').first().locator('span').last().innerText();
  await snap(p,'10-payment');
  await p.goto('/#/personal/orders?tab=uncompleted');
  const row = p.getByRole('row').filter({hasText:orderNumber});
  await row.waitFor();
  const actual = await row.getByRole('cell').allTextContents();
  await snap(p,'10-order-list');
  return {expected,actual:actual.slice(2,4)};
});
test('13', async p => {
  await p.goto('/');
  await role(p,'link','Register').click();
  const dob=p.getByLabel('Date of birth',{exact:true});
  await dob.click();
  const observed=await dob.evaluate(el=>{
    const visible=(node)=>node.getClientRects().length>0;
    const popup=[...document.querySelectorAll('[role=dialog], [role=grid], input[type=date]')].some(visible);
    return {type:el.type,calendar:el.type==='date'||popup};
  });
  await snap(p,'13-birthdate-control');
  return {expected:true,actual:observed.calendar,controlType:observed.type};
});
(async()=>{
  fs.mkdirSync(evidence,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.TEST_CHROMIUM});
  try {
    for (const {id,run} of cases) {
      const context=await browser.newContext({baseURL:origin.origin,viewport:{width:1280,height:900}});
      try {
        const p=await context.newPage();
        p.setDefaultTimeout(7000);
        const observation=await run(p,browser);
        const matches=JSON.stringify(observation.expected)===JSON.stringify(observation.actual);
        console.log(JSON.stringify({id,status:matches?'PASS':'FAIL',...observation}));
        if (!matches && !process.exitCode) process.exitCode=1;
      } catch(err) {
        console.error(JSON.stringify({id,status:'ERROR',message:err.message}));
        process.exitCode=2;
      } finally {await context.close();}
    }
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=2;});

// Pure validation and delivery tests: all fetch calls are mocked; no email is sent.
import assert from "node:assert/strict";
import test from "node:test";
import { FORM_ENDPOINT, EMPTY_CONTACT, validateContactField, validateContact, sendContactMessage } from "../src/lib/contactForm.mjs";

const valid = { name: " Jane Smith ", email: " jane+portfolio@example.com ", message: " Hello Chris! " };

test("all three whitespace-only fields have distinct required errors", () => {
 assert.deepEqual(validateContact({name:" ",email:" ",message:"\n"}), {
  name:"Enter your name.", email:"Enter your email address.", message:"Enter a message."
 });
 assert.equal(validateContact(EMPTY_CONTACT).name,"Enter your name.");
});

test("email validation accepts common addresses and rejects malformed ones", () => {
 assert.deepEqual(validateContact(valid),{});
 for (const email of ["jane@example","@example.com","jane@","jane example.com","jane@example..com","jane@-example.com","jane<>@example.com","jane\\bad@example.com","jane..smith@example.com"]) {
  assert.equal(validateContactField("email",email),"Enter a valid email address.",email);
 }
 for (const email of ["jane@example.co.uk","jane.smith+work@example.org","JANE@EXAMPLE.COM"]) {
  assert.equal(validateContactField("email",email),"",email);
 }
});

test("input length limits remain enforced", () => {
 for (const [key,limit] of [["name",120],["email",254],["message",4000]]) {
  assert.equal(validateContactField(key,"x".repeat(limit+1)),`Use ${limit} characters or fewer.`);
 }
});

test("invalid form data never makes a network request", async () => {
 let calls = 0;
 const result = await sendContactMessage(EMPTY_CONTACT,async()=>{calls++;return {ok:true}});
 assert.equal(calls,0);
 assert.equal(result.ok,false);
});

test("valid submission uses the existing endpoint with trimmed data and JSON response preference", async () => {
 let calls = 0;
 const result = await sendContactMessage(valid,async(url,options)=>{
  calls++;
  assert.equal(url,FORM_ENDPOINT);
  assert.equal(url,"https://formspree.io/f/moewjkla");
  assert.equal(options.method,"POST");
  assert.equal(options.headers.Accept,"application/json");
  assert.deepEqual(Object.fromEntries(options.body.entries()),{name:"Jane Smith",email:"jane+portfolio@example.com",message:"Hello Chris!"});
  return {ok:true,status:200};
 });
 assert.equal(calls,1);
 assert.deepEqual(result,{ok:true});
 assert.equal(valid.message," Hello Chris! ");
});

test("rate limit, service failures and network failures produce useful retry errors", async () => {
 const throttled = await sendContactMessage(valid,async()=>({ok:false,status:429}));
 assert.equal(throttled.ok,false);
 assert.match(throttled.error,/limit has been reached/);
 for (const mock of [async()=>({ok:false,status:500}),async()=>{throw Error("mock offline")}]) {
  const result = await sendContactMessage(valid,mock);
  assert.equal(result.ok,false);
  assert.match(result.error,/Please try again or open your email app/);
 }
});

import { test, expect } from "@playwright/test";

test("Assert Response Status 200", async ({ request }) => {
  const response = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/1234",
  );
  expect(response.status(), "Eshop User Response has Status 200").toBe(200);
});

test("Assert Response Header", async ({ request }) => {
  const response = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/1234",
  );
  const headers = response.headers();
  const contentType = headers["content-type"]; //pozor na velká a malá písmena v hlavičkách
  console.log(headers); //vypíše hlavičky
  expect(contentType, "Header Content-Type have Value").toBe(
    //pozor na velká/malá písmena v hlavičkách
    "application/json; charset=utf-8",
  );
  expect(contentType, "Header Content-Type have Value").toContain(
    "application/json8",
  );
});

test("Assert Response Body", async ({ request }) => {
  const response = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/train",
  );

  // ? Vytažení těla odpovědi v objektu
  const responseBody = await response.json();

  // * Kontroly
  // * Kontroly existence klíčů v response body
  expect(responseBody.timestamp, "responseBody.timestamp exist").toBeTruthy(); // ? Bude fail pokud: "timestamp": ""
  expect(responseBody, "responseBody have property timestamp").toHaveProperty(
    "timestamp",
  ); // ? Bude past i když: "timestamp": ""

  // * Kontroly konkrétní hodnoty
  expect(responseBody.id, "responseBody.id have value").toBe(1);
  expect(responseBody.message, "responseBody.message have value").toBe(
    "TEG#B Training GET request successful",
  );

  // * Kontrola typu property
  expect(typeof responseBody.id, "responseBody.id is a number").toBe("number");
});

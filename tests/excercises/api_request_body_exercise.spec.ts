import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";

test("Exercise: Sending Request with Body", async ({ request }) => {
  const username = faker.internet.username();
  const email = faker.internet.exampleEmail();

  await request.post(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/register",
    {
      data: {
        username, //lze udělat pokud se jmenuje property stejně jako proměnná, jinak by to bylo username: username
        password: "123456",
        email: email,
      },
    },
  );
});

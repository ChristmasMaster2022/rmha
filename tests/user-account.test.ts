import { describe, expect, it } from "vitest";
import { createUserSessionToken, verifyUserSessionToken } from "@/lib/auth/user-session";
import { getBooksBySlugs } from "@/lib/catalog";

describe("User account sessions and personal books lookup", () => {
  it("creates, verifies, and rejects tampered user session tokens", () => {
    const token = createUserSessionToken({
      sub: "user-1",
      email: "student@example.com",
      name: "Стас",
      gradeNumber: 8,
    });

    const decoded = verifyUserSessionToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.name).toBe("Стас");
    expect(decoded?.gradeNumber).toBe(8);

    expect(verifyUserSessionToken(`${token}tampered`)).toBeNull();
    expect(
      verifyUserSessionToken(
        createUserSessionToken(
          { sub: "u", email: "a@b.c", name: "A", gradeNumber: 8 },
          -5
        )
      )
    ).toBeNull();
  });

  it("resolves user selected book slugs in order", async () => {
    const slugs = ["fizyka-8-klas-bariakhtar-2025", "alhebra-8-klas-ister-2025", "non-existent"];
    const books = await getBooksBySlugs(slugs);
    expect(books).toHaveLength(2);
    expect(books[0].slug).toBe("fizyka-8-klas-bariakhtar-2025");
    expect(books[1].slug).toBe("alhebra-8-klas-ister-2025");
  });
});

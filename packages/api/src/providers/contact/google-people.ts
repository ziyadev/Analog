import GooglePeople from "@repo/google-people";

import type { ContactProvider } from "./interfaces";

interface GooglePeopleProviderOptions {
  accessToken: string;
  accountId: string;
}

export class GooglePeopleProvider implements ContactProvider {
  public readonly providerId = "google" as const;
  public readonly accountId: string;
  private client: GooglePeople;

  constructor({ accessToken, accountId }: GooglePeopleProviderOptions) {
    this.accountId = accountId;
    this.client = new GooglePeople({
      accessToken,
    });
  }
}

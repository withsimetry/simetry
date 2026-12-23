import type { ReactNode } from "react";

export type DocumentPage = {
  title: string;
  description: string;
  lead: ReactNode;
  /** Shown under the lead: where this page stands. */
  status: ReactNode;
  /** Full-width content above the text. */
  top?: ReactNode;
  /** Sections for the table of contents, as [id, label]. */
  contents: [string, string][];
  body: ReactNode;
};

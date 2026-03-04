import type { GlobalAfterChangeHook } from "payload";
import { revalidatePath } from "next/cache";

export const revalidateFooter: GlobalAfterChangeHook = ({ doc, req: { context, payload } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info("Revalidating site layout after footer change");
    revalidatePath("/", "layout");
  }

  return doc;
};

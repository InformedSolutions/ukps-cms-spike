import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";
import { revalidatePath } from "next/cache";

export const revalidatePage: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (context.disableRevalidate) {
    return doc;
  }

  if (typeof doc.path === "string" && doc._status === "published") {
    payload.logger.info(`Revalidating page at path: ${doc.path}`);
    revalidatePath(doc.path);
  }

  if (
    typeof previousDoc?.path === "string" &&
    previousDoc._status === "published" &&
    previousDoc.path !== doc.path
  ) {
    payload.logger.info(`Revalidating old page at path: ${previousDoc.path}`);
    revalidatePath(previousDoc.path);
  }

  return doc;
};

export const revalidateDelete: CollectionAfterDeleteHook = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate && typeof doc?.path === "string") {
    payload.logger.info(`Revalidating deleted page at path: ${doc.path}`);
    revalidatePath(doc.path);
  }

  return doc;
};

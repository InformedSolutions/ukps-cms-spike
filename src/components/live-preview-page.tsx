"use client";

import { useEffect, useState } from "react";
import RenderPageLayout from "@/components/render-page-layout";
import { mapPage } from "@/lib/site-page-mapper";
import type { SitePage } from "@/payload/defaultPages";

type LivePreviewMessage = {
  collectionSlug?: string;
  data?: Record<string, unknown>;
  type?: string;
};

type LivePreviewPageProps = {
  page: SitePage;
};

function notifyPreviewReady() {
  const message = {
    ready: true,
    type: "payload-live-preview",
  };

  if (window.opener) {
    window.opener.postMessage(message, window.location.origin);
  }

  if (window.parent !== window) {
    window.parent.postMessage(message, window.location.origin);
  }
}

export default function LivePreviewPage({ page }: LivePreviewPageProps) {
  const [currentPage, setCurrentPage] = useState(page);

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  useEffect(() => {
    notifyPreviewReady();

    const handleMessage = (event: MessageEvent<LivePreviewMessage>) => {
      if (event.origin !== window.location.origin) {
        return;
      }

      if (event.data?.type !== "payload-live-preview" || event.data.collectionSlug !== "pages") {
        return;
      }

      const nextPage = mapPage(event.data.data ?? {});

      if (!nextPage || nextPage.path !== currentPage.path) {
        return;
      }

      setCurrentPage(nextPage);
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [currentPage.path]);

  return <RenderPageLayout blocks={currentPage.layout} />;
}

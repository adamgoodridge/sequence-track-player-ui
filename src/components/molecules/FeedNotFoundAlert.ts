import React from "react";
import { PageContainer, ErrorAlert } from "./index";

function FeedNotFoundAlert({ feedId }: { feedId: number }) {
  return React.createElement(
    PageContainer,
    null,
    React.createElement(ErrorAlert, {
      title: "Feed Not Found",
      errorDetails: {
        message: `The feed with ID ${feedId} was not found.`,
      },
      showRetry: false,
    })
  );
}

export default FeedNotFoundAlert;
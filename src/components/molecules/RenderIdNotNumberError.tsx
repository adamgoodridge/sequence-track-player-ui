import ErrorAlert from "./ErrorAlert";
import PageContainer from "./PageContainer";

export const renderIdNotNumberError: React.FC<{ id: string | undefined }> = ({ id }) => {
  return (
    <PageContainer>
      <ErrorAlert
        title="Invalid Feed ID"
        errorDetails={{
          message: `The feed ID "${id}" is not a valid number. Please provide a valid numeric ID.`,
          suggestionSolution: "Please check the feed ID and try again."
        }}
        variant="danger"
        showRetry={false}
      />
    </PageContainer>
  );
};
export default renderIdNotNumberError;
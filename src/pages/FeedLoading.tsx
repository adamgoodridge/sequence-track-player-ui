import { ErrorAlert, ErrorMessage, LoadingSpinner, PageContainer } from '@components/index';
import type { ErrorDetails, feedIdResponse} from '@types';
import { requestFeedIdByName } from '@utils/loadFeed';
import React, { useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';



const FeedLoading: React.FC = () => {
    const { '*': feedName} = useParams();
    const [feedIdResponse, setFeedIdResponse] = useState<feedIdResponse | null>(null); 
      const [error, setError] = useState<ErrorDetails | null>(null);  
      const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      console.log(`Feed name from URL: ${feedName}`);
      if (!feedName) {
        setError({
          message: "Feed name is missing in the URL.",
        });
        setLoading(false);
        return;
      }
      await requestFeedIdByName({
          feedName,
          setValue: setFeedIdResponse,
          setError: setError
        }).finally(() => setLoading(false));
    }

    loadData();
  }, []);

    // Loading state
  if (loading) {
    return <LoadingSpinner description={`Loading feed: ${feedName}`} />
  }

  // Error state
  if (error) {
    return (
      <PageContainer>
        <ErrorAlert
          title="Configuration Error"
          errorDetails={error}
        />
      </PageContainer>
    );
  }
  // Successful load so redirect to feed page
  if (feedIdResponse) {
    window.location.href = `/feed/${feedIdResponse.feedId}`;
  }

  return <ErrorMessage message="Unable to load feed." />;
};

export default FeedLoading;
 
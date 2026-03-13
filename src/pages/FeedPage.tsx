import React, { useEffect, useState, useRef} from 'react';
import { useParams } from 'react-router-dom';
import { PageContainer, ErrorAlert, LoadingSpinner } from '@components/molecules';
import type { ErrorDetails, Feed, FeedStatus, sessionIdResponse, Setting } from '@types';
import handleOperationComplete from '@utils/handleOperationComplete';
import { loadFeed, loadFeedStatus} from '@utils/loadFeed';
import renderIdNotNumberError from '@components/molecules/RenderIdNotNumberError'; 
import { FeedView } from '@components/organisms';
import { generateSessionId } from '@utils/loadFeed';
import { loadFeedSettingsButtons } from '@utils/loadFeedSettingsButtons';

const FeedDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [feedStatus, setFeedStatus] = useState<FeedStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [feed, setFeed] = useState<Feed | null>(null);
  const [error, setError] = useState<ErrorDetails | null>(null);
  const noOfPendingOperations = 3;
  const [sessionIdResponse, setSessionId] = useState<sessionIdResponse | null>();
  const [, setPendingOperations] = useState(noOfPendingOperations);
  const [Settings, setSettings] = useState<Setting[] | null>(null);
  const hasGeneratedSession = useRef(false);
  // Convert string ID to number and validate
  const feedId = id ? parseInt(id, 10) : NaN;
  const isValidId = !isNaN(feedId) && feedId > 0;

  // Handle invalid ID
  if (!isValidId) {
    return renderIdNotNumberError({ id });
  }

  useEffect(() => {
    const loadData = async () => {
      // Only generate session if we haven't already
      if (!hasGeneratedSession.current) {
        hasGeneratedSession.current = true;
        await generateSessionId({
          feedId,
          setError,
          setValue: setSessionId,
        }).finally(() => handleOperationComplete(setPendingOperations, setLoading));

      }
    }
    loadData();
  }, [feedId]); // Include feedId in dependency array

  // Debug effect to log sessionIdResponse when it changes
  useEffect(() => {
    const loadStatus = async () => {
      if (sessionIdResponse?.sessionId) {
        await loadFeedStatus({
          feedId,
          sessionId: sessionIdResponse.sessionId,
          setError,
          setValue: setFeedStatus,
        }).finally(() => handleOperationComplete(setPendingOperations, setLoading));
        await loadFeedSettingsButtons({
          feedId,
          setError,
          setValue: setSettings,
        }).finally(() => handleOperationComplete(setPendingOperations, setLoading));
      }
    };
    loadStatus();
  }, [sessionIdResponse]);

  // Error state
  if (error) {
    return (
      <PageContainer>
        <ErrorAlert title="Error Fetching Feed" errorDetails={error} />
      </PageContainer>
    );
  }
  // Loading state
  if (loading) {
    return <LoadingSpinner />
  }

  
  if(feedStatus?.isLoaded === true) {
    return <LoadingSpinner description="Feed is loading, please wait..." />;
  }
  
  if (!feed) {
  loadFeed({
    feedId,
    sessionId: sessionIdResponse?.sessionId || '',
    setError,
    setValue: setFeed,
  });
    return <LoadingSpinner description="Feed is loading, please wait..." />;
  }
  feed.sessionId = sessionIdResponse?.sessionId || '';
  return (
     <FeedView feed={feed} controlSettings={Settings} />
  );
};


export default FeedDetailPage;

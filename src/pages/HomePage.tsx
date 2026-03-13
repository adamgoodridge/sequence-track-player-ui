import React, { useState, useEffect } from 'react';
import { SettingsNames, type CommitTime, type ErrorDetails, type Shortcut}  from '@types';
import { LoadingSpinner, ErrorAlert, PageContainer } from '@components/molecules';
import { loadSetting } from '@utils/loadSetting';
import { loadShortcuts } from '@utils/loadShortcuts';
import IconGrid from '@components/molecules/IconGird';
import handleOperationComplete from '@utils/handleOperationComplete';
import { loadCommitTime } from '@utils/loadCommitTime';
import ListShortcuts from '@components/molecules/ListShortcuts';
import Shortcuts from '@components/organisms/Shortcuts';
import Button from '@components/atoms/BootStrapButton';

const HomePage: React.FC = () => {
  const [isLogoView, setIsLogoView] = useState<boolean | null>(null);
  const [shortcuts, setShortcuts] = useState<Shortcut[] | null>(null);
  const [commitTime, setCommitTime] = useState<CommitTime | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorDetails | null>(null);
  const noOfPendingOperations = 3; // number of pending operations
  const [, setPendingOperations] = useState(noOfPendingOperations); // We have 3 operations

  useEffect(() => {
    const loadData = async () => {
      // Load setting
      loadSetting({
        settingName: SettingsNames.LogoView,
        setError: setError,
        setValue: setIsLogoView
      }).finally(() => handleOperationComplete(setPendingOperations, setLoading));

      // Load shortcuts
      loadShortcuts({
        setError,
        setValue: setShortcuts
      }).finally(() => handleOperationComplete(setPendingOperations, setLoading));

      // Load commit time
      loadCommitTime({
        setError,
        setValue: setCommitTime
      }).finally(() => handleOperationComplete(setPendingOperations, setLoading));
    };

    loadData();
  }, []);

  // Loading state
  if (loading) {
    return <LoadingSpinner />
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

  let content;
  if (isLogoView === null) {
    content = <p>Logo view setting is not configured.</p>;
  } else {
    content = <>
      <h1>Welcome to the Home Page</h1>
      <Shortcuts isLogoView={isLogoView} shortcuts={shortcuts || []} />
      <Button variant="primary" onClick={() => window.location.href = '/settings/main'}>Edit Settings</Button>
    </>;
  }

  return (
    <>
      {/* Your home page content based on isLogoView */}
      {content}
      <span style={{fontSize: '15px', fontWeight: 'bold', padding: '5px'}} id="commitTime">Version: {commitTime?.commitTime}</span>
    </>
  );
};

export default HomePage;

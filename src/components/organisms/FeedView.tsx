import type { Feed, Setting } from '@types';
import React, { useRef, useEffect, useState } from 'react';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import { createHandleListen } from '@handlers/player';
import { fetchFeed } from '@fetch/feed';
import { LoadingSpinner } from '@components/molecules';
import BottomRowButtons from '@components/molecules/BottomRowButtons';
import type ShuffleButton from '@handlers/ButtonApi/ShuffleButton';

  const FeedView: React.FC<{ feed: Feed | null }> = ({ feed }) => {
  const [currentFeed, setCurrentFeed] = useState<Feed | null | undefined>(feed);
  const isHandlingListen = useRef(false);
  const lastExecutionTime = useRef(0);
  const audioRef = useRef<any>(null);
  const hasSetStartTime = useRef(false);
  const [audioPlayer, setAudioPlayer] = useState<React.ReactElement | null>(null);
  const [bottomRowButtons, setBottomRowButtons] = useState<React.ReactElement | null>(null);
  if (!feed) {
    return <LoadingSpinner />;
  }

  // Set start time when audio data is loaded
  const handleLoadedData = () => {
    if (audioRef.current?.audio.current && !hasSetStartTime.current && currentFeed) {
      audioRef.current.audio.current.currentTime = currentFeed.currentPosition || 0;
      hasSetStartTime.current = true;
    }
  };

  const handleEnded = async () => {
    const result = (await fetchFeed({ feedId: feed.feedId, action: 'next', sessionId: feed.sessionId || '' })).data;
    // Reset the start time flag so the new track can set its position
    hasSetStartTime.current = false;
    setCurrentFeed(result);
  }

  // Custom function to run every second while playing
  const handleListen = createHandleListen({ isHandlingListen, lastExecutionTime, feed });

  // Create AudioPlayer when feed changes
  useEffect(() => {
    // Reset start time flag when feed changes
    hasSetStartTime.current = false;
    if (!currentFeed) {
      setAudioPlayer(<p>Error loading audio</p>);
      return;
    }
    const audioPlayerProps = {
      onEnded: handleEnded,
      volume: 1,
      showSkipControls: true,
      progressUpdateInterval: 100,
      ref: audioRef,
      onLoadedData: handleLoadedData,
      src: currentFeed.trackUrl,
      onListen: handleListen, // This runs every second while playing
      autoPlay: true,
    };
    setAudioPlayer(<AudioPlayer {...audioPlayerProps} />);
    setBottomRowButtons(<BottomRowButtons feedId={feed.feedId} />);
  }, [currentFeed]);

  // Early return for loading state
  if (!currentFeed) {
    return (
      <center>
        <LoadingSpinner />
      </center>
    );
  }
  return (  
    <center>
      <a href={currentFeed.trackUrl} id={`titleLink${currentFeed.feedId}`}>
        <h1 id={`title${currentFeed.feedId}`}>{currentFeed.trackName}</h1>
      </a>
      {audioPlayer}
      <p>Track Count {currentFeed.trackCurrentCount}</p>
      {bottomRowButtons}
    </center>
  );
}
export default FeedView;
import { patchFeedLength } from '@fetch/feed';
import type { Feed } from '@types';
import type { MutableRefObject } from 'react';

interface HandleListenParams {
  isHandlingListen: MutableRefObject<boolean>;
  lastExecutionTime: MutableRefObject<number>;
  feed: Feed
}

export const createHandleListen = ({ isHandlingListen, lastExecutionTime, feed
 }: HandleListenParams) => {
  return async (event: any) => {
    // Get current time from audio element (already in seconds)
    const currentSecond = Math.floor(event.target.currentTime);
    const now = Date.now();
    
    // Throttle to maximum once per second (1000ms)
    if (now - lastExecutionTime.current < 1000) {
      return;
    }

    // Prevent multiple simultaneous executions
    if (isHandlingListen.current) {
      return;
    }

    isHandlingListen.current = true;
    lastExecutionTime.current = now;

    try {
      feed.currentPosition = currentSecond;
      // This function runs every second while the audio is playing
      // Add your custom logic here - now has access to feed data
      // For example: update position, send analytics, etc.
      await patchFeedLength(feed);
    } finally {
      isHandlingListen.current = false;
    }
  };
};
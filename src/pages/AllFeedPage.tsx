import React from 'react';

const FeedsPage: React.FC = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Current Feeds</h1>
          <p>This is the feeds page content.</p>
        </div>
      </div>

          <textarea
            rows={20}
            style={{ width: '100%' }}
          />
    </div>
  );
};

export default FeedsPage;

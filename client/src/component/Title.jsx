import React from 'react';

const Title = ({ text }) => {
  return (
    <div className="my-8">
      <h2 className="text-3xl font-bold text-gray-300 inline-block relative pb-3 capitalize tracking-wide">
        {text}
        <span className="absolute left-0 bottom-0 w-12 h-1 bg-primary rounded"></span>
      </h2>
    </div>
  );
};

export default Title;

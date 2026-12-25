import React from 'react';
import { weddingConfig } from '../config/weddingConfig';

export const ClosingFooter: React.FC = () => {
  return (
    <footer className="bg-white px-5 pb-16 pt-12 text-center sm:px-8">
      <div className="mx-auto max-w-xl">
        <div className="font-serif text-5xl font-semibold text-[#9A1B3A]">
          {weddingConfig.couple.monogram}
        </div>

        <p className="mt-5 font-serif text-lg italic leading-relaxed text-[#2A1E22] sm:text-xl">
          {weddingConfig.closing.message}
        </p>

        <div className="mx-auto my-6 h-px w-24 gold-hairline" />

        <p className="font-script text-3xl text-[#9A1B3A]">{weddingConfig.closing.signOff}</p>
        <h2 className="mt-1 font-serif text-2xl font-normal tracking-wide text-[#2A1E22] sm:text-3xl">
          {weddingConfig.couple.partnerOne.firstName} &amp;{' '}
          {weddingConfig.couple.partnerTwo.firstName}
        </h2>
      </div>
    </footer>
  );
};

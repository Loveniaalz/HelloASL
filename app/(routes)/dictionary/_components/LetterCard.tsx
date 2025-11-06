import React from 'react';

interface LetterCardProps {
  letter: string;
}

export const LetterCard: React.FC<LetterCardProps> = ({ letter }) => {
  return (
    <li>
      <a className="group block overflow-hidden">
        <img
          src={`/letters/${letter}.png`}
          alt={letter}
          className="h-[200px] w-full object-contain transition duration-500 group-hover:scale-105 sm:h-[250px]"
        />
        <div className="relative bg-white pt-3">
          <h3 className="text-xl text-gray-700 group-hover:underline text-center group-hover:underline-offset-4">
            {letter}
          </h3>
        </div>
      </a>
    </li>
  );
};


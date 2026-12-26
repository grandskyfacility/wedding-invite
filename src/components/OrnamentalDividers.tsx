interface DividerProps {
  tone?: 'gold' | 'light';
  className?: string;
}

export function LotusDivider({ tone = 'gold', className = '' }: DividerProps) {
  const stroke = tone === 'light' ? '#E5C168' : '#A67A2E';
  const lineClass = tone === 'light' ? 'bg-[#E5C168]/40' : 'bg-[#B88735]/35';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-16 sm:w-24 ${lineClass}`} />
      <svg
        width="34"
        height="22"
        viewBox="0 0 34 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 2C14.8 6.5 14.5 11.2 17 16C19.5 11.2 19.2 6.5 17 2Z"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M17 16C13.2 14.8 10.2 11.5 9.2 6.5C12.8 7.5 15.3 10.8 17 16Z"
          stroke={stroke}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M17 16C20.8 14.8 23.8 11.5 24.8 6.5C21.2 7.5 18.7 10.8 17 16Z"
          stroke={stroke}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M17 16C11.5 16.5 6.8 14.8 3.5 11.2C7.4 10.2 12 11.8 17 16Z"
          stroke={stroke}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M17 16C22.5 16.5 27.2 14.8 30.5 11.2C26.6 10.2 22 11.8 17 16Z"
          stroke={stroke}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="19" r="1.4" fill={stroke} />
      </svg>
      <span className={`h-px w-16 sm:w-24 ${lineClass}`} />
    </div>
  );
}

export function TrishulEmblem({
  className = 'w-8 h-8',
  color = '#6E141E',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 5V43"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24 27C15 27 12.5 21 12.5 14C12.5 11.8 13.4 9.7 14.6 8.2"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 27C33 27 35.5 21 35.5 14C35.5 11.8 34.6 9.7 33.4 8.2"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 4.5L21 11.5H27L24 4.5Z"
        fill={color}
      />
      <path
        d="M14.2 7.5L11.5 12.8L16.4 11.6L14.2 7.5Z"
        fill={color}
      />
      <path
        d="M33.8 7.5L36.5 12.8L31.6 11.6L33.8 7.5Z"
        fill={color}
      />
      <path
        d="M19.5 31.5L28.5 28.5L28.5 34.5L19.5 31.5Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 31.5L19.5 28.5L19.5 34.5L28.5 31.5Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="31.5" r="2.2" fill={color} />
    </svg>
  );
}

export function DiamondFlourish({ tone = 'gold' }: { tone?: 'gold' | 'light' }) {
  const color = tone === 'light' ? 'text-[#E5C168]' : 'text-[#9E6F21]';
  const line = tone === 'light' ? 'bg-[#E5C168]/35' : 'bg-[#B88735]/30';
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className={`h-px w-10 ${line}`} />
      <span className={`text-xs ${color}`}>❖</span>
      <span className={`h-px w-10 ${line}`} />
    </div>
  );
}

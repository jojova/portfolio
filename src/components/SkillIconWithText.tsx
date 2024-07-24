import React, { useState } from 'react';

type SkillIconWithTextProps = {
  icon: React.ElementType;
  hoverColor?: string;
  text: string;
  isTextSmall?: boolean;
};

const SkillIconWithText: React.FC<SkillIconWithTextProps> = (props) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group flex flex-col items-center justify-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <props.icon
        className="text-3xl"
        style={{
          color: isHovered ? props.hoverColor : '#DFD5D6',
          transition: 'color 0.3s',
        }}
      />
      <h2
        className={`text-center text-white ${props.isTextSmall ? 'text-sm' : 'text-lg'}`}
      >
        {props.text}
      </h2>
    </div>
  );
};

export default SkillIconWithText;

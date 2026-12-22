import React, { useEffect, useState } from 'react';
import useThemeContext from '@theme/hooks/useThemeContext';

interface ThemedImgProps {
  src: string;
  alt?: string;
  darkSrc?: string;
}

// fig1.png -> fig1-dark.png
const toDarkSrc = (src: string) => src.replace(/(\.[a-z0-9]+)$/i, '-dark$1');

// Shows `src` in light mode and its `-dark` version (or `darkSrc`) in dark mode.
// Falls back to the light image if the dark one fails to load.
const ThemedImg: React.FC<ThemedImgProps> = ({ src, alt = '', darkSrc }) => {
  const { isDarkTheme } = useThemeContext();
  const dark = darkSrc ?? toDarkSrc(src);
  const [darkMissing, setDarkMissing] = useState(false);

  useEffect(() => setDarkMissing(false), [dark]);

  const current = isDarkTheme && !darkMissing ? dark : src;

  return (
    <img
      src={current}
      alt={alt}
      onError={() => {
        if (current === dark) setDarkMissing(true);
      }}
    />
  );
};

export default ThemedImg;

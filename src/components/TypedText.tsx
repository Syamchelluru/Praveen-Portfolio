import React, { useState, useEffect } from 'react';

interface TypedTextProps {
  strings: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  delaySpeed?: number;
}

const TypedText: React.FC<TypedTextProps> = ({
  strings,
  typeSpeed = 100,
  deleteSpeed = 50,
  delaySpeed = 2000,
}) => {
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentString = strings[currentStringIndex];
      
      if (isDeleting) {
        setCurrentText(currentString.substring(0, currentText.length - 1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentStringIndex((prev) => (prev + 1) % strings.length);
        }
      } else {
        setCurrentText(currentString.substring(0, currentText.length + 1));
        
        if (currentText === currentString) {
          setTimeout(() => setIsDeleting(true), delaySpeed);
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentStringIndex, strings, typeSpeed, deleteSpeed, delaySpeed]);

  return (
    <span>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default TypedText;
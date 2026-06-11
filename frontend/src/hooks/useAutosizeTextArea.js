import { useLayoutEffect, useRef } from 'react';

export function useAutosizeTextArea(value, options = {}) {
  const textareaRef = useRef(null);
  const {
    minHeight = 96,
    maxHeight = 360,
    extraSpace = 2,
  } = options;

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    const nextHeight = Math.min(
      maxHeight,
      Math.max(minHeight, textarea.scrollHeight + extraSpace)
    );

    textarea.style.height = `${nextHeight}px`;
  }, [value, minHeight, maxHeight, extraSpace]);

  return textareaRef;
}

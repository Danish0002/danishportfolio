import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const CardTransitionContext = createContext(null);

export function CardTransitionProvider({ children }) {
  const [transitionState, setTransitionState] = useState({
    active: false,
    card: null,
  });

  const timerRef = useRef(null);

  const triggerCardFlush = useCallback((cardData) => {
    if (!cardData || !cardData.id) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Activate transition overlay with card details
    setTransitionState({
      active: true,
      card: cardData,
    });

    // At mid-point (160ms), perform the smooth page alignment
    setTimeout(() => {
      const el = document.getElementById(cardData.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 160);

    // End transition overlay cleanly when card completes flight
    timerRef.current = setTimeout(() => {
      setTransitionState({
        active: false,
        card: null,
      });
    }, 520);
  }, []);

  return (
    <CardTransitionContext.Provider value={{ transitionState, triggerCardFlush }}>
      {children}
    </CardTransitionContext.Provider>
  );
}

export function useCardTransition() {
  const context = useContext(CardTransitionContext);
  if (!context) {
    throw new Error('useCardTransition must be used within a CardTransitionProvider');
  }
  return context;
}

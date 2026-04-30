/**
 * Advanced animation utilities for enhanced micro-interactions
 */

export const animations = {
  // Card animations
  cardHover: {
    initial: { scale: 1, rotateX: 0, rotateY: 0 },
    hover: { scale: 1.02, rotateX: 2, rotateY: 2 },
    transition: { duration: 0.2, ease: 'easeOut' }
  },
  
  cardDrag: {
    drag: { scale: 1.05, rotate: 5, opacity: 0.8 },
    transition: { duration: 0.1 }
  },
  
  cardDrop: {
    drop: { scale: 1, rotate: 0, opacity: 1 },
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  },

  // List animations
  listGlow: {
    initial: { boxShadow: '0 0 0 rgba(59, 130, 246, 0)' },
    glow: { boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' },
    transition: { duration: 0.3 }
  },

  // Button animations
  buttonPulse: {
    pulse: {
      scale: [1, 1.05, 1],
      transition: { duration: 0.3, repeat: 1 }
    }
  },

  // Notification animations
  notificationSlide: {
    initial: { y: -100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -100, opacity: 0 },
    transition: { duration: 0.3, ease: 'easeOut' }
  },

  // Background animations
  gradientShift: {
    animate: {
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: { duration: 10, repeat: Infinity, ease: 'linear' }
    }
  }
};

/**
 * Add spring physics to elements
 */
export const springConfig = {
  gentle: { stiffness: 100, damping: 10 },
  bouncy: { stiffness: 300, damping: 15 },
  snappy: { stiffness: 500, damping: 25 }
};

/**
 * Generate random floating animation
 */
export const generateFloatAnimation = (delay = 0) => ({
  initial: { y: 0 },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      delay,
      ease: 'easeInOut'
    }
  }
});

/**
 * Create shimmer effect for loading states
 */
export const shimmerEffect = {
  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
  backgroundSize: '200% 100%',
  animate: {
    backgroundPosition: ['-200% 0', '200% 0'],
    transition: { duration: 1.5, repeat: Infinity, ease: 'linear' }
  }
};

/**
 * Particle burst animation for celebrations
 */
export const createParticleBurst = (x, y) => {
  const particles = [];
  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
  
  for (let i = 0; i < 12; i++) {
    const angle = (Math.PI * 2 * i) / 12;
    const velocity = 100 + Math.random() * 100;
    
    particles.push({
      id: i,
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 4 + Math.random() * 4,
      lifetime: 1000
    });
  }
  
  return particles;
};

/**
 * Typewriter effect for text
 */
export const typewriterEffect = (text, speed = 50) => {
  return text.split('').map((char, index) => ({
    char,
    delay: index * speed,
    opacity: 0,
    animate: { opacity: 1 },
    transition: { duration: 0.1, delay: index * speed }
  }));
};

/**
 * Magnetic button effect
 */
export const magneticEffect = (e) => {
  const button = e.currentTarget;
  const rect = button.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  
  const distance = Math.sqrt(x * x + y * y);
  const maxDistance = Math.max(rect.width, rect.height) / 2;
  
  if (distance < maxDistance) {
    const strength = (maxDistance - distance) / maxDistance;
    const moveX = (x / maxDistance) * strength * 10;
    const moveY = (y / maxDistance) * strength * 10;
    
    button.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + strength * 0.05})`;
  }
};

export const resetMagneticEffect = (e) => {
  e.currentTarget.style.transform = '';
};

/**
 * Parallax scrolling effect
 */
export const createParallaxEffect = (element, speed = 0.5) => {
  const handleScroll = () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * speed;
    element.style.transform = `translateY(${rate}px)`;
  };
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
};

/**
 * Stagger animation for lists
 */
export const staggerChildren = (delay = 0.1) => {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay: delay,
      duration: 0.3,
      ease: 'easeOut'
    }
  };
};

export default animations;

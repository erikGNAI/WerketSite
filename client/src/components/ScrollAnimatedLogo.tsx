import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import frame001 from '@assets/frame_001.png';
import frame002 from '@assets/frame_002.png';
import frame003 from '@assets/frame_003.png';
import frame004 from '@assets/frame_004.png';
import frame005 from '@assets/frame_005.png';
import frame006 from '@assets/frame_006.png';
import frame007 from '@assets/frame_007.png';
import frame008 from '@assets/frame_008.png';
import frame009 from '@assets/frame_009.png';
import frame010 from '@assets/frame_010.png';
import frame011 from '@assets/frame_011.png';
import frame012 from '@assets/frame_012.png';
import frame013 from '@assets/frame_013.png';
import frame014 from '@assets/frame_014.png';
import frame015 from '@assets/frame_015.png';
import frame016 from '@assets/frame_016.png';
import frame017 from '@assets/frame_017.png';
import frame018 from '@assets/frame_018.png';
import frame019 from '@assets/frame_019.png';
import frame020 from '@assets/frame_020.png';
import frame021 from '@assets/frame_021.png';
import frame022 from '@assets/frame_022.png';
import frame023 from '@assets/frame_023.png';
import frame024 from '@assets/frame_024.png';
import frame025 from '@assets/frame_025.png';
import frame026 from '@assets/frame_026.png';
import frame027 from '@assets/frame_027.png';
import frame028 from '@assets/frame_028.png';
import frame029 from '@assets/frame_029.png';
import frame030 from '@assets/frame_030.png';
import frame031 from '@assets/frame_031.png';
import frame032 from '@assets/frame_032.png';
import frame033 from '@assets/frame_033.png';
import frame034 from '@assets/frame_034.png';
import frame035 from '@assets/frame_035.png';
import frame036 from '@assets/frame_036.png';
import frame037 from '@assets/frame_037.png';
import frame038 from '@assets/frame_038.png';
import frame039 from '@assets/frame_039.png';
import frame040 from '@assets/frame_040.png';
import frame041 from '@assets/frame_041.png';
import frame042 from '@assets/frame_042.png';
import frame043 from '@assets/frame_043.png';
import frame044 from '@assets/frame_044.png';
import frame045 from '@assets/frame_045.png';
import frame046 from '@assets/frame_046.png';
import frame047 from '@assets/frame_047.png';
import frame048 from '@assets/frame_048.png';
import frame049 from '@assets/frame_049.png';
import frame050 from '@assets/frame_050.png';

const frames = [
  frame001, frame002, frame003, frame004, frame005,
  frame006, frame007, frame008, frame009, frame010,
  frame011, frame012, frame013, frame014, frame015,
  frame016, frame017, frame018, frame019, frame020,
  frame021, frame022, frame023, frame024, frame025,
  frame026, frame027, frame028, frame029, frame030,
  frame031, frame032, frame033, frame034, frame035,
  frame036, frame037, frame038, frame039, frame040,
  frame041, frame042, frame043, frame044, frame045,
  frame046, frame047, frame048, frame049, frame050
];

export default function ScrollAnimatedLogo() {
  const [currentFrame, setCurrentFrame] = useState(0);
  const totalFrames = frames.length;

  const handleScroll = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = Math.min(scrollTop / documentHeight, 1);
    
    // Play animation in reverse - start from last frame and go to first as user scrolls down
    const frameIndex = Math.floor((1 - scrollProgress) * (totalFrames - 1));
    setCurrentFrame(frameIndex);
  }, [totalFrames]);

  useEffect(() => {
    // Throttle scroll events for better performance
    let ticking = false;
    
    const scrollListener = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    
    // Set initial frame
    handleScroll();

    return () => window.removeEventListener('scroll', scrollListener);
  }, [handleScroll]);

  return (
    <motion.div
      className="w-10 h-10 flex items-center justify-center"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img
        src={frames[currentFrame]}
        alt="Werket Creative Logo"
        className="w-full h-full object-contain"
        style={{ 
          filter: 'drop-shadow(0 2px 4px rgba(128, 122, 255, 0.2))',
          transition: 'filter 0.2s ease'
        }}
      />
    </motion.div>
  );
}
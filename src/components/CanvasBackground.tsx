import React, { useEffect, useRef } from 'react';

export const CanvasBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameCount = 144;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;

    let images: HTMLImageElement[] = [];
    let currentFrameIndex = 0;

    const currentFramePath = (index: number) => 
      `/images/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

    // Preload all images
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFramePath(i);
      images.push(img);
    }

    const render = () => {
      if (images[currentFrameIndex] && images[currentFrameIndex].complete) {
        const img = images[currentFrameIndex];
        
        // Match canvas intrinsic size to the image size for best GPU scaling
        if (canvas.width !== img.width || canvas.height !== img.height) {
          canvas.width = img.width;
          canvas.height = img.height;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, img.width, img.height);
      }
    };

    // Render initially once the first image is loaded
    images[0].onload = render;

    const handleResize = () => {
      render();
    };
    
    window.addEventListener('resize', handleResize);

    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
      
      let scrollFraction = 0;
      if (maxScrollTop > 0) {
        scrollFraction = scrollTop / maxScrollTop;
      }
      
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(scrollFraction * frameCount))
      );
      
      requestAnimationFrame(() => {
        currentFrameIndex = frameIndex;
        render();
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-screen h-screen object-cover -z-10"
      style={{ pointerEvents: 'none' }}
    />
  );
};

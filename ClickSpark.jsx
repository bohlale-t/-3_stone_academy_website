import React, { useRef, useEffect } from "react";

export default function ClickSpark({
  children,
  sparkColor = "#ffc694",
  duration = 650,
  size = 25,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let animationFrameId;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime;
        if (elapsed > duration) return false;

        const progress = elapsed / duration;
        const radius = spark.size * (1 - progress);
        const distance = spark.maxDistance * progress;

        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 1 - progress;

        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI) / 4;
          const startX = spark.x + Math.cos(angle) * (distance * 0.4);
          const startY = spark.y + Math.sin(angle) * (distance * 0.4);
          const endX = spark.x + Math.cos(angle) * distance;
          const endY = spark.y + Math.sin(angle) * distance;

          ctx.moveTo(startX, startY);
          ctx.lineTo(endX, endY);
        }
        ctx.stroke();

        return true;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleClick = (e) => {
      const spark = {
        x: e.clientX,
        y: e.clientY,
        startTime: Date.now(),
        size: size,
        maxDistance: size * 2.5,
      };
      sparksRef.current.push(spark);
    };

    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [sparkColor, duration, size]);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen overflow-x-hidden">
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-50 w-full h-full"
      />
      {children}
    </div>
  );
}
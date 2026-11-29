import React, { useRef, useEffect } from 'react';
import { useAccent } from '@/context/AccentContext';

interface CanvasGridProps {
  className?: string;
}

export default function CanvasGrid({ className }: CanvasGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { accent } = useAccent();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const cellSize = 44;
    const litCells: Map<string, { x: number; y: number; alpha: number; intensity: number }> = new Map();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;

      const col = Math.floor(mouseX / cellSize);
      const row = Math.floor(mouseY / cellSize);

      // Light up mouse cell and immediate neighbors with subtle falloff
      for (let dc = -1; dc <= 1; dc++) {
        for (let dr = -1; dr <= 1; dr++) {
          const c = col + dc;
          const r = row + dr;
          if (c >= 0 && r >= 0 && c * cellSize < width && r * cellSize < height) {
            const key = `${c},${r}`;
            const dist = Math.sqrt(dc * dc + dr * dr);
            const intensity = dist === 0 ? 1 : 0.6 / (dist + 0.2);
            litCells.set(key, {
              x: c * cellSize,
              y: r * cellSize,
              alpha: Math.min(1, (litCells.get(key)?.alpha || 0) + intensity * 0.8),
              intensity,
            });
          }
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle base hairline grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x <= width; x += cellSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // 2. Render and decay cursor-lit cells
      litCells.forEach((cell, key) => {
        if (cell.alpha <= 0.01) {
          litCells.delete(key);
          return;
        }

        // Draw illuminated cell border
        ctx.strokeStyle = accent.hex;
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = cell.alpha * 0.55;
        ctx.strokeRect(cell.x + 0.5, cell.y + 0.5, cellSize, cellSize);

        // Draw inner glow fill
        ctx.fillStyle = accent.hex;
        ctx.globalAlpha = cell.alpha * 0.12;
        ctx.fillRect(cell.x + 1, cell.y + 1, cellSize - 1, cellSize - 1);

        // Highlight intersection dot
        ctx.globalAlpha = cell.alpha * 0.9;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cell.x, cell.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Smooth decay (~40 frames fadeout)
        cell.alpha *= 0.94;
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [accent]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className || ''}`}
    />
  );
}

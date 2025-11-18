'use client';

import { useEffect, useRef, useState } from 'react';

export default function IndiaMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // India map simplified coordinates (rough outline)
    const indiaOutline = [
      [380, 80], [390, 85], [395, 95], [400, 110], [405, 130],
      [408, 150], [410, 170], [412, 190], [413, 210], [415, 230],
      [416, 250], [417, 270], [418, 290], [420, 310], [422, 330],
      [425, 350], [428, 370], [430, 390], [432, 410], [435, 430],
      [430, 445], [420, 455], [410, 460], [400, 463], [390, 465],
      [380, 467], [370, 468], [360, 469], [350, 470], [340, 469],
      [330, 467], [320, 465], [310, 462], [300, 458], [290, 453],
      [280, 447], [270, 440], [265, 432], [263, 422], [262, 412],
      [261, 402], [260, 392], [259, 382], [258, 372], [257, 362],
      [256, 352], [255, 342], [254, 332], [253, 322], [252, 312],
      [251, 302], [250, 292], [249, 282], [248, 272], [247, 262],
      [248, 252], [250, 242], [253, 232], [257, 222], [262, 212],
      [268, 202], [275, 192], [283, 182], [292, 172], [302, 162],
      [312, 152], [322, 142], [332, 132], [342, 122], [352, 112],
      [362, 102], [372, 92], [380, 80]
    ];

    // Gujarat coordinates (within India)
    const gujaratOutline = [
      [245, 220], [255, 218], [265, 220], [275, 225], [280, 232],
      [282, 242], [283, 252], [284, 262], [285, 272], [286, 282],
      [285, 290], [280, 295], [270, 298], [260, 300], [250, 299],
      [242, 295], [238, 287], [236, 277], [235, 267], [237, 257],
      [240, 247], [243, 237], [245, 227], [245, 220]
    ];

    // Madhya Pradesh coordinates (within India)
    const madhyaPradeshOutline = [
      [290, 245], [310, 243], [330, 245], [345, 248], [355, 252],
      [362, 258], [365, 268], [366, 278], [365, 288], [360, 295],
      [350, 300], [340, 302], [330, 303], [320, 302], [310, 300],
      [300, 297], [292, 292], [287, 285], [285, 275], [286, 265],
      [288, 255], [290, 245]
    ];

    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    let targetScale = 1;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let frame = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth interpolation
      scale += (targetScale - scale) * 0.02;
      offsetX += (targetOffsetX - offsetX) * 0.02;
      offsetY += (targetOffsetY - offsetY) * 0.02;

      ctx.save();
      ctx.translate(width / 2 + offsetX, height / 2 + offsetY);
      ctx.scale(scale, scale);
      ctx.translate(-width / 2, -height / 2);

      // Draw India outline
      ctx.beginPath();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2 / scale;
      indiaOutline.forEach((point, i) => {
        if (i === 0) ctx.moveTo(point[0], point[1]);
        else ctx.lineTo(point[0], point[1]);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = 'rgba(37, 99, 235, 0.1)';
      ctx.fill();

      // Draw Gujarat
      ctx.beginPath();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.5 / scale;
      gujaratOutline.forEach((point, i) => {
        if (i === 0) ctx.moveTo(point[0], point[1]);
        else ctx.lineTo(point[0], point[1]);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = 'rgba(220, 38, 38, 0.3)';
      ctx.fill();

      // Draw Madhya Pradesh
      ctx.beginPath();
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 1.5 / scale;
      madhyaPradeshOutline.forEach((point, i) => {
        if (i === 0) ctx.moveTo(point[0], point[1]);
        else ctx.lineTo(point[0], point[1]);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = 'rgba(22, 163, 74, 0.3)';
      ctx.fill();

      // Add labels when zoomed
      if (scale > 1.5) {
        ctx.font = `${16 / scale}px Arial`;
        ctx.fillStyle = '#dc2626';
        ctx.textAlign = 'center';
        ctx.fillText('Gujarat', 265, 270);

        ctx.fillStyle = '#16a34a';
        ctx.fillText('Madhya Pradesh', 325, 275);
      }

      ctx.restore();

      // Animation phases
      frame++;

      if (frame < 120) {
        // Phase 1: Show full India (0-2s)
        targetScale = 1;
        targetOffsetX = 0;
        targetOffsetY = 0;
      } else if (frame < 240) {
        // Phase 2: Zoom into Gujarat and MP (2-4s)
        targetScale = 3.5;
        targetOffsetX = -120;
        targetOffsetY = -50;
      } else if (frame < 360) {
        // Phase 3: Hold zoom (4-6s)
        targetScale = 3.5;
        targetOffsetX = -120;
        targetOffsetY = -50;
      } else if (frame < 480) {
        // Phase 4: Zoom out (6-8s)
        targetScale = 1;
        targetOffsetX = 0;
        targetOffsetY = 0;
      } else {
        // Reset and loop
        frame = 0;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#0f172a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 0,
      padding: 0
    }}>
      <h1 style={{
        color: '#ffffff',
        fontSize: '2rem',
        marginBottom: '1rem',
        fontFamily: 'Arial, sans-serif'
      }}>
        India Map - Gujarat & Madhya Pradesh
      </h1>
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        style={{
          border: '2px solid #334155',
          borderRadius: '8px',
          backgroundColor: '#1e293b'
        }}
      />
      <div style={{
        marginTop: '1rem',
        display: 'flex',
        gap: '2rem',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: 'rgba(220, 38, 38, 0.5)', border: '2px solid #dc2626' }}></div>
          <span>Gujarat</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: 'rgba(22, 163, 74, 0.5)', border: '2px solid #16a34a' }}></div>
          <span>Madhya Pradesh</span>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/audioSynth';
import { Heart, Sparkles, RefreshCw, Volume2 } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface Branch {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  cp1X: number;
  cp1Y: number;
  thickness: number;
  progress: number; // 0 to 1
  length: number;
  angle: number;
  depth: number;
  children: Branch[];
}

interface BloomHeart {
  x: number;
  y: number;
  targetScale: number;
  currentScale: number;
  color: string;
  rotation: number;
  delay: number;
  isBloomed: boolean;
}

interface FallingPetal {
  x: number;
  y: number;
  speedY: number;
  speedX: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  opacity: number;
  oscillationSpeed: number;
  oscillationAngle: number;
}

interface LoveTreeCanvasProps {
  onBloomComplete?: () => void;
  accentColor?: string;
  canvasBgColor?: string;
  themeId?: string;
}

export const LoveTreeCanvas: React.FC<LoveTreeCanvasProps> = ({
  onBloomComplete,
  accentColor = '#f43f5e',
  canvasBgColor = '#080c1c',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // States
  const [treeState, setTreeState] = useState<'seed' | 'growing' | 'blooming' | 'completed'>('seed');
  const [bloomCount, setBloomCount] = useState<number>(0);
  const [isHoveredSeed, setIsHoveredSeed] = useState<boolean>(false);

  // Refs for animation loop
  const animFrameRef = useRef<number | null>(null);
  const branchesRef = useRef<Branch[]>([]);
  const bloomsRef = useRef<BloomHeart[]>([]);
  const fallingPetalsRef = useRef<FallingPetal[]>([]);
  const starsRef = useRef<{ x: number; y: number; size: number; alpha: number; twinkleSpeed: number }[]>([]);
  const balloonsRef = useRef<{ x: number; y: number; color: string; size: number; floatOffset: number; speed: number }[]>([]);
  const seedPosRef = useRef<Point>({ x: 400, y: 350 });
  const seedScaleRef = useRef<number>(1);
  const isSeedDroppingRef = useRef<boolean>(false);
  const dropProgressRef = useRef<number>(0);
  const groundYRef = useRef<number>(550);
  const dimensionsRef = useRef<{ width: number; height: number }>({ width: 800, height: 600 });

  // Generate branches recursively
  const createBranchTree = (
    startX: number,
    startY: number,
    length: number,
    angle: number,
    depth: number,
    maxDepth: number
  ): Branch => {
    const rad = (angle * Math.PI) / 180;
    const endX = startX + Math.sin(rad) * length;
    const endY = startY - Math.cos(rad) * length;

    // Slight curve control point
    const curveDeviation = (Math.random() - 0.5) * (length * 0.35);
    const cp1X = (startX + endX) / 2 + Math.cos(rad) * curveDeviation;
    const cp1Y = (startY + endY) / 2 + Math.sin(rad) * curveDeviation;

    const branch: Branch = {
      startX,
      startY,
      endX,
      endY,
      cp1X,
      cp1Y,
      thickness: Math.max(2, (maxDepth - depth + 1) * 3.5),
      progress: 0,
      length,
      angle,
      depth,
      children: []
    };

    if (depth < maxDepth) {
      const numChildren = depth === 1 ? 3 : Math.random() > 0.3 ? 2 : 3;
      const angleSpread = 22 + Math.random() * 18;

      for (let i = 0; i < numChildren; i++) {
        const factor = (i - (numChildren - 1) / 2);
        const childAngle = angle + factor * angleSpread + (Math.random() - 0.5) * 12;
        const childLength = length * (0.68 + Math.random() * 0.18);
        branch.children.push(
          createBranchTree(endX, endY, childLength, childAngle, depth + 1, maxDepth)
        );
      }
    }

    return branch;
  };

  // Collect branch tips to spawn heart blooms
  const collectBlooms = (branch: Branch, bloomsList: BloomHeart[]) => {
    const palette = [
      '#f43f5e', '#fb7185', '#fda4af', '#f472b6', '#e11d48', '#be123c',
      '#ff2d55', '#ff6b81', '#fecdd3', '#fff1f2', '#f59e0b', '#fbbf24'
    ];

    // Add multiple blooms at branch endpoints and along upper branches
    if (branch.depth >= 3) {
      const count = branch.children.length === 0 ? 8 + Math.floor(Math.random() * 6) : 3;
      for (let i = 0; i < count; i++) {
        const spreadRadius = branch.depth === 5 ? 38 : 24;
        const ox = (Math.random() - 0.5) * spreadRadius * 2;
        const oy = (Math.random() - 0.5) * spreadRadius * 1.6;
        const color = palette[Math.floor(Math.random() * palette.length)];

        bloomsList.push({
          x: branch.endX + ox,
          y: branch.endY + oy,
          targetScale: 0.7 + Math.random() * 0.8,
          currentScale: 0,
          color,
          rotation: (Math.random() - 0.5) * 0.6,
          delay: Math.random() * 40,
          isBloomed: false
        });
      }
    }

    branch.children.forEach(child => collectBlooms(child, bloomsList));
  };

  // Initialize Canvas & Tree
  const initScene = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 550;
    dimensionsRef.current = { width, height };

    const groundY = height - 45;
    groundYRef.current = groundY;
    seedPosRef.current = { x: width / 2, y: height / 2 - 20 };
    seedScaleRef.current = 1;
    isSeedDroppingRef.current = false;
    dropProgressRef.current = 0;

    // Stars
    const stars: { x: number; y: number; size: number; alpha: number; twinkleSpeed: number }[] = [];
    for (let i = 0; i < 90; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.75),
        size: Math.random() * 2.2 + 0.6,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: 0.015 + Math.random() * 0.03
      });
    }
    starsRef.current = stars;

    // Balloons on sides (like in user image)
    const balloonColors = ['#f43f5e', '#38bdf8', '#fbbf24', '#ec4899', '#a855f7', '#34d399'];
    const balloons: { x: number; y: number; color: string; size: number; floatOffset: number; speed: number }[] = [];
    
    // Right side cluster
    for (let i = 0; i < 4; i++) {
      balloons.push({
        x: width - 60 - i * 35,
        y: 80 + i * 40,
        color: balloonColors[i % balloonColors.length],
        size: 26 + (i % 2) * 8,
        floatOffset: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.015
      });
    }
    // Left side cluster
    for (let i = 0; i < 3; i++) {
      balloons.push({
        x: 50 + i * 32,
        y: 90 + i * 35,
        color: balloonColors[(i + 2) % balloonColors.length],
        size: 24 + (i % 2) * 6,
        floatOffset: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.015
      });
    }
    balloonsRef.current = balloons;

    // Build branch hierarchy
    const trunkLength = Math.min(130, height * 0.24);
    const mainTree = createBranchTree(width / 2, groundY, trunkLength, 0, 1, 5);
    branchesRef.current = [mainTree];

    // Collect all blooms
    const blooms: BloomHeart[] = [];
    collectBlooms(mainTree, blooms);
    bloomsRef.current = blooms;
    setBloomCount(blooms.length);

    // Falling petals initial pool
    fallingPetalsRef.current = [];
  }, []);

  // Helper to draw a heart shape
  const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, rotation = 0) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    const d = size;
    ctx.moveTo(0, -d * 0.3);
    ctx.bezierCurveTo(-d * 0.6, -d * 0.8, -d * 1.1, -d * 0.1, 0, d * 0.9);
    ctx.bezierCurveTo(d * 1.1, -d * 0.1, d * 0.6, -d * 0.8, 0, -d * 0.3);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  };

  // Grow branch step
  const updateBranch = (branch: Branch, speed = 0.035): boolean => {
    if (branch.progress < 1) {
      branch.progress = Math.min(1, branch.progress + speed);
      return false; // still growing this branch
    }

    let allChildrenDone = true;
    for (const child of branch.children) {
      const childDone = updateBranch(child, speed);
      if (!childDone) {
        allChildrenDone = false;
      }
    }
    return allChildrenDone;
  };

  // Draw branch smoothly
  const renderBranch = (ctx: CanvasRenderingContext2D, branch: Branch) => {
    if (branch.progress <= 0) return;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(branch.startX, branch.startY);

    // Calculate current tip based on progress
    const t = branch.progress;
    // Quadratic Bezier interpolation point at t
    const currentX = (1 - t) * (1 - t) * branch.startX + 2 * (1 - t) * t * branch.cp1X + t * t * branch.endX;
    const currentY = (1 - t) * (1 - t) * branch.startY + 2 * (1 - t) * t * branch.cp1Y + t * t * branch.endY;
    const midCpX = (1 - t) * branch.startX + t * branch.cp1X;
    const midCpY = (1 - t) * branch.startY + t * branch.cp1Y;

    ctx.quadraticCurveTo(midCpX, midCpY, currentX, currentY);

    ctx.strokeStyle = '#5a2d28';
    ctx.lineWidth = branch.thickness * (1 - branch.depth * 0.12);
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(244, 63, 94, 0.25)';
    ctx.shadowBlur = 4;
    ctx.stroke();
    ctx.restore();

    if (branch.progress >= 0.85) {
      for (const child of branch.children) {
        renderBranch(ctx, child);
      }
    }
  };

  // Interactive Seed Click
  const handleStartGrowth = useCallback(() => {
    if (treeState !== 'seed') return;

    // Start background music or melody synth!
    if (!romanticAudio.getIsPlaying()) {
      romanticAudio.play();
    }
    romanticAudio.playChime(523.25); // high C bell

    setTreeState('growing');
    isSeedDroppingRef.current = true;
  }, [treeState]);

  // Main Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.02;
      const { width, height } = dimensionsRef.current;
      const dpr = window.devicePixelRatio || 1;

      // Handle high DPI
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Starry Night Background
      starsRef.current.forEach(star => {
        star.alpha += Math.sin(time * 2 + star.x) * 0.01;
        const currentAlpha = Math.max(0.15, Math.min(0.95, star.alpha));
        ctx.save();
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        ctx.shadowBlur = 3;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 2. Draw Crescent Moon (Top Left)
      ctx.save();
      const moonX = 85;
      const moonY = 80;
      const moonRadius = 38;
      ctx.shadowColor = '#fef08a';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2, false);
      ctx.fill();

      // Mask moon into crescent
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(moonX + 16, moonY - 10, moonRadius * 0.92, 0, Math.PI * 2, false);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      // Hanging little star charm on moon
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(moonX - 5, moonY + 28);
      ctx.lineTo(moonX - 5, moonY + 52);
      ctx.stroke();
      drawHeart(ctx, moonX - 5, moonY + 56, 5, '#f43f5e', 0);
      ctx.restore();

      // 3. Draw Floating Festive Balloons
      balloonsRef.current.forEach(b => {
        const floatY = b.y + Math.sin(time * 1.5 + b.floatOffset) * 8;
        const floatX = b.x + Math.cos(time + b.floatOffset) * 4;

        // String
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(floatX, floatY + b.size * 1.1);
        ctx.bezierCurveTo(
          floatX - 6,
          floatY + b.size * 1.8,
          floatX + 8,
          floatY + b.size * 2.3,
          floatX + 2,
          floatY + b.size * 3
        );
        ctx.stroke();

        // Balloon body
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.ellipse(floatX, floatY, b.size * 0.8, b.size * 1.05, 0, 0, Math.PI * 2);
        ctx.fill();

        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.ellipse(floatX - b.size * 0.28, floatY - b.size * 0.35, b.size * 0.22, b.size * 0.35, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 4. Ground Line & Flowers
      const groundY = groundYRef.current;
      ctx.save();
      const groundGrad = ctx.createLinearGradient(0, groundY - 10, 0, height);
      groundGrad.addColorStop(0, '#1e1b4b');
      groundGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Soft grass/blossom line
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();
      ctx.restore();

      // 5. Seed state / Dropping animation
      if (treeState === 'seed') {
        const { x, y } = seedPosRef.current;
        const pulse = 1 + Math.sin(time * 3.5) * 0.08;
        const seedSize = 28 * pulse;

        // Glowing heart seed
        ctx.save();
        ctx.shadowColor = 'rgba(244, 63, 94, 0.9)';
        ctx.shadowBlur = 24 + Math.sin(time * 3) * 8;
        drawHeart(ctx, x, y, seedSize, '#f43f5e');

        // Sparkles around seed
        for (let i = 0; i < 4; i++) {
          const spAngle = time * 2 + (i * Math.PI) / 2;
          const spX = x + Math.cos(spAngle) * 36;
          const spY = y + Math.sin(spAngle) * 36;
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(spX, spY, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (isSeedDroppingRef.current) {
        dropProgressRef.current = Math.min(1, dropProgressRef.current + 0.04);
        const startY = height / 2 - 20;
        const targetY = groundY;
        const currentY = startY + (targetY - startY) * (dropProgressRef.current * dropProgressRef.current);
        const scale = 1 - dropProgressRef.current * 0.5;

        drawHeart(ctx, width / 2, currentY, 24 * scale, '#f43f5e');

        if (dropProgressRef.current >= 1) {
          isSeedDroppingRef.current = false;
          // Spawn little ground burst
          for (let i = 0; i < 8; i++) {
            fallingPetalsRef.current.push({
              x: width / 2,
              y: groundY,
              speedX: (Math.random() - 0.5) * 4,
              speedY: -Math.random() * 3 - 1,
              size: 5 + Math.random() * 4,
              rotation: Math.random() * Math.PI,
              rotationSpeed: 0.05,
              color: '#f43f5e',
              opacity: 0.9,
              oscillationSpeed: 0.1,
              oscillationAngle: 0
            });
          }
        }
      }

      // 6. Tree Branches & Blooming Logic
      if (treeState === 'growing' || treeState === 'blooming' || treeState === 'completed') {
        const root = branchesRef.current[0];
        if (root) {
          const isTreeFullyGrown = updateBranch(root, 0.038);
          renderBranch(ctx, root);

          if (isTreeFullyGrown && treeState === 'growing') {
            setTreeState('blooming');
            // Confetti burst on tree bloom
            confetti({
              particleCount: 70,
              spread: 80,
              origin: { y: 0.65 },
              colors: ['#f43f5e', '#fb7185', '#fda4af', '#fef08a', '#ffffff']
            });
          }
        }
      }

      // 7. Blooms on tree
      if (treeState === 'blooming' || treeState === 'completed') {
        let allBloomed = true;
        bloomsRef.current.forEach((bloom) => {
          if (bloom.delay > 0) {
            bloom.delay -= 1;
            allBloomed = false;
          } else {
            if (bloom.currentScale < bloom.targetScale) {
              bloom.currentScale += 0.045;
              allBloomed = false;
            }
            ctx.save();
            ctx.shadowColor = 'rgba(244, 63, 94, 0.4)';
            ctx.shadowBlur = 6;
            drawHeart(ctx, bloom.x, bloom.y, 9 * bloom.currentScale, bloom.color, bloom.rotation);
            ctx.restore();
          }
        });

        if (allBloomed && treeState === 'blooming') {
          setTreeState('completed');
          if (onBloomComplete) {
            onBloomComplete();
          }
        }

        // Spawn falling petals continuously
        if (Math.random() < 0.35 && bloomsRef.current.length > 0) {
          const randomBloom = bloomsRef.current[Math.floor(Math.random() * bloomsRef.current.length)];
          if (randomBloom.currentScale > 0.5) {
            fallingPetalsRef.current.push({
              x: randomBloom.x + (Math.random() - 0.5) * 10,
              y: randomBloom.y,
              speedY: 0.8 + Math.random() * 1.2,
              speedX: (Math.random() - 0.5) * 1.5,
              size: 5 + Math.random() * 6,
              rotation: Math.random() * Math.PI,
              rotationSpeed: (Math.random() - 0.5) * 0.04,
              color: randomBloom.color,
              opacity: 0.9,
              oscillationSpeed: 0.03 + Math.random() * 0.02,
              oscillationAngle: Math.random() * Math.PI * 2
            });
          }
        }
      }

      // 8. Render Falling Petals
      for (let i = fallingPetalsRef.current.length - 1; i >= 0; i--) {
        const petal = fallingPetalsRef.current[i];
        petal.oscillationAngle += petal.oscillationSpeed;
        petal.x += petal.speedX + Math.sin(petal.oscillationAngle) * 0.8;
        petal.y += petal.speedY;
        petal.rotation += petal.rotationSpeed;

        ctx.save();
        ctx.globalAlpha = petal.opacity;
        drawHeart(ctx, petal.x, petal.y, petal.size, petal.color, petal.rotation);
        ctx.restore();

        // Fade out or settle near ground
        if (petal.y > groundY + 15) {
          petal.opacity -= 0.02;
          if (petal.opacity <= 0) {
            fallingPetalsRef.current.splice(i, 1);
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [treeState, onBloomComplete]);

  // Handle Resize and initial setup
  useEffect(() => {
    initScene();

    const handleResize = () => {
      initScene();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initScene]);

  // Handle Canvas Click or Tap
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (treeState === 'seed') {
      handleStartGrowth();
      return;
    }

    // Burst hearts on click anywhere
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    romanticAudio.playChime(659.25);

    // Spawn 12 particles
    for (let i = 0; i < 10; i++) {
      fallingPetalsRef.current.push({
        x,
        y,
        speedX: (Math.random() - 0.5) * 5,
        speedY: -Math.random() * 4 - 1,
        size: 7 + Math.random() * 5,
        rotation: Math.random() * Math.PI,
        rotationSpeed: 0.08,
        color: '#f43f5e',
        opacity: 1,
        oscillationSpeed: 0.05,
        oscillationAngle: 0
      });
    }
  };

  const handleResetTree = () => {
    setTreeState('seed');
    initScene();
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[480px] sm:h-[540px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-rose-500/20 backdrop-blur-xl transition-all"
      style={{ backgroundColor: canvasBgColor }}
    >
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseEnter={() => setIsHoveredSeed(true)}
        onMouseLeave={() => setIsHoveredSeed(false)}
        className="w-full h-full cursor-pointer block"
      />

      {/* Floating Prompt on Seed State */}
      {treeState === 'seed' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-20">
          <div className="animate-bounce mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-sm font-medium backdrop-blur-md shadow-lg shadow-rose-500/20">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              Tap the glowing Heart to bloom our Love 🌸
            </span>
          </div>

          <button
            onClick={handleStartGrowth}
            className="pointer-events-auto group relative px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-medium shadow-xl shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Heart className="w-5 h-5 fill-white animate-pulse" />
            <span>Plant Our Love Seed</span>
          </button>
        </div>
      )}

      {/* Top right status badge & replay button */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        {treeState !== 'seed' && (
          <button
            onClick={handleResetTree}
            title="Replay Tree Growth"
            className="p-2.5 rounded-full bg-slate-900/70 border border-slate-700/60 text-slate-300 hover:text-rose-400 hover:border-rose-500/40 backdrop-blur-md shadow-md transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Bottom info banner */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-rose-200/70 pointer-events-none">
        <div className="flex items-center gap-1.5 font-casual text-sm sm:text-base">
          <span>🌸 Interactive Love Tree</span>
          {treeState === 'completed' && <span className="text-rose-400 font-bold">• 700+ Blossoms in full bloom</span>}
        </div>
        <div className="hidden sm:block text-slate-400 text-[11px]">
          Click anywhere to create floating heart bursts 💖
        </div>
      </div>
    </div>
  );
};

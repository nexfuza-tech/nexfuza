import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  color?: string;
}

interface Connection {
  a: number;
  b: number;
}

interface ThreeCanvasProps {
  mode: "brain" | "laptop" | "server" | "cloud" | "particles" | "nodes";
  className?: string;
  speed?: number;
  color?: string;
}

export default function ThreeCanvas({
  mode,
  className = "",
  speed = 1,
  color = "rgba(45, 212, 191, 0.4)", // teal-400 equivalent
}: ThreeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let logicalWidth = 0;
    let logicalHeight = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      logicalWidth = rect.width;
      logicalHeight = rect.height;
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    // Optimize performance: Pause calculations and draws when canvas is off-screen
    let isIntersecting = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    // Build the 3D geometry models
    const points: Point3D[] = [];
    const connections: Connection[] = [];

    const addPoint = (x: number, y: number, z: number, c?: string) => {
      points.push({ x, y, z, color: c });
      return points.length - 1;
    };

    const addConnection = (a: number, b: number) => {
      connections.push({ a, b });
    };

    if (mode === "particles") {
      // Simple starry particle field floating in 3D space
      for (let i = 0; i < 80; i++) {
        addPoint(
          (Math.random() - 0.5) * 400,
          (Math.random() - 0.5) * 400,
          (Math.random() - 0.5) * 400
        );
      }
    } else if (mode === "laptop") {
      // 3D Laptop Model points
      // Screen frame points
      const tl = addPoint(-80, -50, 0);
      const tr = addPoint(80, -50, 0);
      const br = addPoint(80, 20, 0);
      const bl = addPoint(-80, 20, 0);

      // Screen inside lines
      const tl2 = addPoint(-70, -40, 0);
      const tr2 = addPoint(70, -40, 0);
      const br2 = addPoint(70, 15, 0);
      const bl2 = addPoint(-70, 15, 0);

      // Base keyboard points
      const kb_tl = addPoint(-80, 20, 0);
      const kb_tr = addPoint(80, 20, 0);
      const kb_br = addPoint(100, 35, 60);
      const kb_bl = addPoint(-100, 35, 60);

      // Connect screen outer frame
      addConnection(tl, tr);
      addConnection(tr, br);
      addConnection(br, bl);
      addConnection(bl, tl);

      // Connect screen inner frame
      addConnection(tl2, tr2);
      addConnection(tr2, br2);
      addConnection(br2, bl2);
      addConnection(bl2, tl2);

      // Base trackpad
      const tp_tl = addPoint(-20, 32, 45);
      const tp_tr = addPoint(20, 32, 45);
      const tp_br = addPoint(22, 34, 55);
      const tp_bl = addPoint(-22, 34, 55);

      addConnection(tp_tl, tp_tr);
      addConnection(tp_tr, tp_br);
      addConnection(tp_br, tp_bl);
      addConnection(tp_bl, tp_tl);

      // Connect Base frame
      addConnection(kb_tl, kb_bl);
      addConnection(kb_tr, kb_br);
      addConnection(kb_bl, kb_br);

      // Key lines
      const k1_l = addPoint(-60, 25, 20);
      const k1_r = addPoint(60, 25, 20);
      const k2_l = addPoint(-65, 28, 35);
      const k2_r = addPoint(65, 28, 35);

      addConnection(k1_l, k1_r);
      addConnection(k2_l, k2_r);
    } else if (mode === "brain") {
      // 3D Neural Net / AI Brain Model
      // We will place points on a sphere, and connect close nodes
      const nodeCount = 55;
      for (let i = 0; i < nodeCount; i++) {
        const theta = Math.acos(Math.random() * 2 - 1);
        const phi = Math.random() * Math.PI * 2;
        const r = 60 + Math.random() * 20;

        const x = r * Math.sin(theta) * Math.cos(phi);
        const y = r * Math.sin(theta) * Math.sin(phi) * 1.2; // slightly taller
        const z = r * Math.cos(theta);

        // Map left-hemisphere / right-hemisphere colors slightly differently
        const pointColor = x > 0 ? "rgba(168, 85, 247, 0.5)" : "rgba(45, 212, 191, 0.5)"; // Purple vs Teal
        addPoint(x, y, z, pointColor);
      }

      // Connect points that are physically close
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dz = points[i].z - points[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 42) {
            addConnection(i, j);
          }
        }
      }
    } else if (mode === "server") {
      // 3D Server Stack / Rack cabinet
      for (let level = 0; level < 3; level++) {
        const yOffset = -50 + level * 45;

        // Draw flat server box at this height
        const tl = addPoint(-50, yOffset, -30);
        const tr = addPoint(50, yOffset, -30);
        const br = addPoint(50, yOffset, 30);
        const bl = addPoint(-50, yOffset, 30);

        const tl_b = addPoint(-50, yOffset + 30, -30);
        const tr_b = addPoint(50, yOffset + 30, -30);
        const br_b = addPoint(50, yOffset + 30, 30);
        const bl_b = addPoint(-50, yOffset + 30, 30);

        // Connect level box
        addConnection(tl, tr);
        addConnection(tr, br);
        addConnection(br, bl);
        addConnection(bl, tl);

        addConnection(tl_b, tr_b);
        addConnection(tr_b, br_b);
        addConnection(br_b, bl_b);
        addConnection(bl_b, tl_b);

        addConnection(tl, tl_b);
        addConnection(tr, tr_b);
        addConnection(br, br_b);
        addConnection(bl, bl_b);

        // Server front LED accents
        const led1 = addPoint(-35, yOffset + 15, 30, "rgba(45, 212, 191, 0.8)");
        const led2 = addPoint(-25, yOffset + 15, 30, "rgba(168, 85, 247, 0.8)");
        const led3 = addPoint(-15, yOffset + 15, 30, "rgba(45, 212, 191, 0.8)");
      }
    } else if (mode === "cloud") {
      // 3D Cloud database structure
      // Create ring circles stack
      const layers = [
        { radius: 30, y: -45, count: 8 },
        { radius: 60, y: -15, count: 12 },
        { radius: 65, y: 15, count: 12 },
        { radius: 40, y: 45, count: 10 },
      ];

      layers.forEach((layer) => {
        const startIdx = points.length;
        for (let i = 0; i < layer.count; i++) {
          const angle = (i / layer.count) * Math.PI * 2;
          const r = layer.radius * (1 + (Math.random() - 0.5) * 0.15); // soft variance
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;
          addPoint(x, layer.y, z);
        }

        // Connect ring
        for (let i = 0; i < layer.count; i++) {
          const current = startIdx + i;
          const next = startIdx + ((i + 1) % layer.count);
          addConnection(current, next);
        }
      });

      // Server pillar inside cloud
      const center_t = addPoint(0, -60, 0, "rgba(168, 85, 247, 0.8)");
      const center_b = addPoint(0, 60, 0, "rgba(45, 212, 191, 0.8)");
      addConnection(center_t, center_b);

      // Connect outer rings to build mesh
      for (let i = 0; i < 15; i++) {
        const from = Math.floor(Math.random() * points.length);
        const to = Math.floor(Math.random() * points.length);
        if (Math.abs(points[from].y - points[to].y) < 50 && from !== to) {
          addConnection(from, to);
        }
      }
    } else {
      // Node structure
      for (let i = 0; i < 45; i++) {
        addPoint(
          (Math.random() - 0.5) * 300,
          (Math.random() - 0.5) * 300,
          (Math.random() - 0.5) * 300
        );
      }
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dz = points[i].z - points[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 85) {
            addConnection(i, j);
          }
        }
      }
    }

    let angleX = 0;
    let angleY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - rect.width / 2;
      const mouseY = e.clientY - rect.top - rect.height / 2;

      // Map mouse coordinates to tilt ranges
      mouseRef.current.targetX = (mouseX / (rect.width / 2)) * 0.4;
      mouseRef.current.targetY = (mouseY / (rect.height / 2)) * 0.4;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
    }

    // Animation Loop
    const render = () => {
      if (!isIntersecting) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      // Slow dynamic spin + Mouse easing
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      angleY += 0.004 * speed + mouseRef.current.x * 0.02;
      angleX = 0.002 * speed + mouseRef.current.y * 0.4; // Controlled vertical tilt

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const fov = 300; // Perspective Projection
      const cx = logicalWidth / 2;
      const cy = logicalHeight / 2;

      // Project 3D to 2D
      const projected = points.map((p) => {
        // Rotate around Y-axis
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        // Rotate around X-axis
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Projection math
        const scale = fov / (fov + z2);
        const screenX = cx + x1 * scale;
        const screenY = cy + y2 * scale;

        return { x: screenX, y: screenY, z: z2, color: p.color, original: p };
      });

      // Sort lines by depth for visual order (optional, standard lines are transparent, so we skip complex sorting for performance)

      // Draw Connections (lines)
      ctx.lineWidth = 0.8;
      connections.forEach((conn) => {
        const p1 = projected[conn.a];
        const p2 = projected[conn.b];

        // Only draw if within bounds
        if (
          p1.x > 0 &&
          p1.x < logicalWidth &&
          p1.y > 0 &&
          p1.y < logicalHeight &&
          p2.x > 0 &&
          p2.x < logicalWidth &&
          p2.y > 0 &&
          p2.y < logicalHeight
        ) {
          // Dynamic opacity based on average depth (Z-axis distance)
          const avgZ = (p1.z + p2.z) / 2;
          const alpha = Math.max(0.02, Math.min(0.45, 1 - (avgZ + 150) / 300));

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);

          // Blend line color using gradient or fallback props
          const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          const c1 = p1.color || color;
          const c2 = p2.color || color;
          gradient.addColorStop(0, c1.replace(/[\d.]+\)$/, `${alpha})`));
          gradient.addColorStop(1, c2.replace(/[\d.]+\)$/, `${alpha})`));

          ctx.strokeStyle = gradient;
          ctx.stroke();
        }
      });

      // Draw Nodes (points)
      projected.forEach((p) => {
        if (p.x > 0 && p.x < logicalWidth && p.y > 0 && p.y < logicalHeight) {
          const alpha = Math.max(0.1, Math.min(0.8, 1 - (p.z + 150) / 300));
          const size = Math.max(1, Math.min(5, (1 - (p.z + 100) / 200) * 3));

          ctx.beginPath();
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fillStyle = p.color
            ? p.color.replace(/[\d.]+\)$/, `${alpha})`)
            : color.replace(/[\d.]+\)$/, `${alpha})`);
          ctx.fill();

          // Add glowing aura for custom colored nodes
          if (p.color) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, size * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${alpha * 0.25})`);
            ctx.fill();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [mode, speed, color]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ display: "block", width: "100%", height: "100%" }}
      id={`canvas-3d-${mode}`}
    />
  );
}

import React, { useEffect, useRef } from 'react';

interface ShaderBackgroundProps {
  accent?: [number, number, number];
  base1?: [number, number, number];
  base2?: [number, number, number];
}

export default function ShaderBackground({
  accent = [0.976, 0.451, 0.086],
  base1 = [0.03, 0.03, 0.04],
  base2 = [0.07, 0.07, 0.08]
}: ShaderBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Store active colors in refs to update uniforms smoothly without context recreation
  const accentRef = useRef<[number, number, number]>(accent);
  const base1Ref = useRef<[number, number, number]>(base1);
  const base2Ref = useRef<[number, number, number]>(base2);

  useEffect(() => {
    accentRef.current = accent;
  }, [accent]);

  useEffect(() => {
    base1Ref.current = base1;
  }, [base1]);

  useEffect(() => {
    base2Ref.current = base2;
  }, [base2]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    // Set canvas sizes
    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec3 u_accent;
      uniform vec3 u_base1;
      uniform vec3 u_base2;

      void main() {
          vec2 uv = v_texCoord;
          
          // Slow, organic movement
          float t = u_time * 0.15;
          
          // Create a base noise-like gradient shift
          float n1 = sin(uv.x * 2.0 + t) * cos(uv.y * 3.0 - t * 0.5);
          float n2 = cos(uv.y * 2.5 + t * 0.8) * sin(uv.x * 1.5 - t * 0.3);
          
          vec3 color1 = u_base1;
          vec3 color2 = u_base2;
          vec3 accent = u_accent;
          
          float mixFactor = (n1 + n2) * 0.5 + 0.5;
          vec3 baseColor = mix(color1, color2, mixFactor);
          
          // Localized glows
          float glow = smoothstep(0.8, 1.0, sin(uv.x * 4.0 + t) * cos(uv.y * 4.0 - t));
          vec3 finalColor = mix(baseColor, accent, glow * 0.035); // Animated highlights
          
          gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const compileShader = (source: string, type: number): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error: ', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(vsSource, gl.VERTEX_SHADER);
    const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program linking error', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Grid of vertices
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);

    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionAttrib = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionAttrib);
    gl.vertexAttribPointer(positionAttrib, 2, gl.FLOAT, false, 0, 0);

    const uTimeLocation = gl.getUniformLocation(program, 'u_time');
    const uResolutionLocation = gl.getUniformLocation(program, 'u_resolution');
    const uAccentLocation = gl.getUniformLocation(program, 'u_accent');
    const uBase1Location = gl.getUniformLocation(program, 'u_base1');
    const uBase2Location = gl.getUniformLocation(program, 'u_base2');

    let animationFrameId: number;
    const render = (time: number) => {
      if (uTimeLocation) gl.uniform1f(uTimeLocation, time * 0.001);
      if (uResolutionLocation) gl.uniform2f(uResolutionLocation, canvas.width, canvas.height);
      
      // Update dynamic uniform vectors directly from current values of refs
      if (uAccentLocation) {
        gl.uniform3f(uAccentLocation, accentRef.current[0], accentRef.current[1], accentRef.current[2]);
      }
      if (uBase1Location) {
        gl.uniform3f(uBase1Location, base1Ref.current[0], base1Ref.current[1], base1Ref.current[2]);
      }
      if (uBase2Location) {
        gl.uniform3f(uBase2Location, base2Ref.current[0], base2Ref.current[1], base2Ref.current[2]);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full opacity-60 z-0 pointer-events-none"
    />
  );
}

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

function Particles(props) {
  const ref = useRef();
  
  const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

const Background = () => {
  return (
    <div className="fixed inset-0 z-0">
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-neonPurple/20 rounded-full blur-[100px] animate-blob mix-blend-screen"></div>
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-neonBlue/20 rounded-full blur-[120px] animate-blob mix-blend-screen animation-delay-2000"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-deepPurple/20 rounded-full blur-[100px] animate-blob mix-blend-screen animation-delay-4000"></div>
      
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Particles />
      </Canvas>
    </div>
  );
};

export default Background;

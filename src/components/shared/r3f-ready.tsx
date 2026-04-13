"use client";

import { Canvas } from "@react-three/fiber";

export function R3FReady() {
    return (
        <div className="h-56 w-full overflow-hidden rounded-xl border border-zinc-200/60 bg-linear-to-b from-indigo-500/10 to-transparent dark:border-zinc-800/60">
            <Canvas camera={{ position: [0, 0, 4], fov: 55 }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[4, 4, 4]} intensity={1.2} />
                <mesh rotation={[0.35, 0.35, 0]}>
                    <torusKnotGeometry args={[0.9, 0.25, 120, 18]} />
                    <meshStandardMaterial color="#4f46e5" wireframe />
                </mesh>
            </Canvas>
        </div>
    );
}

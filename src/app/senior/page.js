"use client";

import { useState, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, useGLTF, Html } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Calculator, FileText, Code, X, Minus, Square } from "lucide-react";

// Mock OS Components

const Apps = {
  Terminal: { id: 'terminal', icon: Terminal, title: 'Term_v1.0', color: 'bg-green-500' },
  Math: { id: 'math', icon: Calculator, title: 'Math.exe', color: 'bg-blue-500' },
  Notes: { id: 'notes', icon: FileText, title: 'Notes.txt', color: 'bg-yellow-500' },
  Code: { id: 'code', icon: Code, title: 'IDE', color: 'bg-purple-500' },
};

function Window({ app, onClose }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="absolute top-20 left-20 w-[600px] h-[400px] bg-slate-900 rounded-lg border border-slate-700 shadow-2xl overflow-hidden flex flex-col font-mono text-sm"
      drag
      dragConstraints={{ left: 0, right: 1000, top: 0, bottom: 600 }}
    >
      <div className="h-8 bg-slate-800 flex items-center justify-between px-2 select-none border-b border-slate-700">
        <span className="text-slate-300">{app.title}</span>
        <div className="flex gap-2">
           <div className="p-1 hover:bg-slate-700 rounded"><Minus size={12} className="text-white"/></div>
           <div className="p-1 hover:bg-slate-700 rounded"><Square size={12} className="text-white"/></div>
           <div onClick={onClose} className="p-1 hover:bg-red-500 rounded cursor-pointer"><X size={12} className="text-white"/></div>
        </div>
      </div>
      <div className="flex-1 p-4 text-green-400 overflow-auto bg-black/50">
        {app.id === 'terminal' && (
            <div className="space-y-2">
                <p>{`> Initializing system...`}</p>
                <p>{`> Loading kernel... OK`}</p>
                <p>{`> Mounting virtual drive... OK`}</p>
                <p className="animate-pulse">{`> _`}</p>
            </div>
        )}
        {app.id === 'math' && (
             <div className="grid grid-cols-4 gap-2 text-white">
                 {[7,8,9,'/',4,5,6,'*',1,2,3,'-',0,'.','=','+'].map(k => (
                     <div key={k} className="bg-slate-700 p-4 text-center rounded hover:bg-slate-600 cursor-pointer">{k}</div>
                 ))}
             </div>
        )}
        {app.id === 'code' && (
             <code className="text-blue-300">
                 {`function learn() {\n  while(alive) {\n    explore();\n    create();\n  }\n}`}
             </code>
        )}
         {app.id === 'notes' && (
             <textarea className="w-full h-full bg-transparent resize-none focus:outline-none text-slate-300" defaultValue="Homework due: Monday..." />
        )}
      </div>
    </motion.div>
  );
}

function Laptop({ open, setOpen, onReady }) {
    const group = useRef();
    const screen = useRef();
    
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        
        // Appear animation: Rise up
        if (group.current.position.y < -1) {
            group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, -1, 0.05);
        } else if (!open) {
            setOpen(true);
        }

        // Opening animation
        if (open && screen.current.rotation.x < 0) { // 0 is open 90deg effectively in this setup? No wait.
             // Closed: Rotation X = -PI/2 (flat against base)
             // Open: Rotation X = 0 (vertical) or slight angle
             screen.current.rotation.x = THREE.MathUtils.lerp(screen.current.rotation.x, -0.2, 0.05);
        }
        
        if (open && Math.abs(screen.current.rotation.x + 0.2) < 0.01) {
            onReady();
        }
    });

    return (
        <group ref={group} position={[0, -10, 0]} rotation={[0.2, 0, 0]}>
             {/* Base */}
            <mesh position={[0, -0.25, 0]}>
                <boxGeometry args={[10, 0.5, 7]} />
                <meshStandardMaterial color="#333" roughness={0.5} metalness={0.8} />
            </mesh>
            
            {/* Screen Group Pivot */}
            <group ref={screen} position={[0, 0, -3.5]} rotation={[-Math.PI / 2, 0, 0]}>
                 <group position={[0, 3, 0]}> {/* Offset center so pivot is at bottom */}
                      {/* Screen Case */}
                    <mesh>
                        <boxGeometry args={[10, 6, 0.2]} />
                        <meshStandardMaterial color="#222" roughness={0.5} metalness={0.8} />
                    </mesh>
                    {/* Display */}
                    <mesh position={[0, 0, 0.11]}>
                        <planeGeometry args={[9.5, 5.5]} />
                        <meshBasicMaterial color="#000" /> {/* Screen black initially */}
                         {/* We could project the HTML texture here but for crisp UI we'll overlay HTML */}
                    </mesh>
                 </group>
            </group>
        </group>
    );
}

export default function SeniorPage() {
  const [booted, setBooted] = useState(false);
  const [laptopOpen, setLaptopOpen] = useState(false);
  const [activeWindows, setActiveWindows] = useState([]);

  // Zoom camera in when booted
  const CameraRig = () => {
      useFrame((state) => {
          if (booted) {
              state.camera.position.lerp(new THREE.Vector3(0, 0.5, 3), 0.05);
              state.camera.lookAt(0, 0, -3); // Look at screen center roughly
          }
      });
      return null;
  }

  const openApp = (appId) => {
      if (!activeWindows.includes(appId)) {
          setActiveWindows([...activeWindows, appId]);
      }
  };

  const closeApp = (appId) => {
      setActiveWindows(activeWindows.filter(id => id !== appId));
  };

  return (
    <div className="w-full h-screen bg-slate-900 overflow-hidden">
        {/* 3D Scene */}
      <div className="absolute inset-0">
          <Canvas shadows camera={{ position: [0, 5, 15], fov: 45 }}>
            <Environment preset="city" />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} intensity={1} castShadow />
            <Laptop open={laptopOpen} setOpen={setLaptopOpen} onReady={() => setTimeout(() => setBooted(true), 1000)} />
            <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={20} blur={2} far={4} />
            <CameraRig />
          </Canvas>
      </div>

      {/* OS Overlay (Fades in when booted) */}
      <AnimatePresence>
      {booted && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1 }}
            className="absolute inset-0 z-10 p-12 flex items-center justify-center bg-transparent pointer-events-none" 
            // Pointer events none on container so we can click through to 3D if needed, 
            // but here we want to block interaction with 3D except for the screen area
          >
              {/* Fake Screen Container matching 3D projection roughly */}
              {/* In a real production app we'd project this exactly or use a fullscreen overlay mode */}
              {/* For this prompt, let's just make it fullscreen UI as requested "Camera zooms into the screen" */}
              
              <div className="w-full h-full bg-slate-900/90 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col pointer-events-auto relative">
                  
                  {/* Desktop Area */}
                  <div className="flex-1 relative p-8">
                       <div className="grid grid-cols-1 gap-8 w-24">
                           {Object.values(Apps).map(app => (
                               <div key={app.id} onClick={() => openApp(app.id)} className="flex flex-col items-center gap-2 cursor-pointer group">
                                   <div className={`w-16 h-16 ${app.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                       <app.icon className="text-white w-8 h-8" />
                                   </div>
                                   <span className="text-white text-xs font-mono bg-black/50 px-2 py-1 rounded">{app.title}</span>
                               </div>
                           ))}
                       </div>

                       {/* Active Windows */}
                       <AnimatePresence>
                           {activeWindows.map(id => (
                               <Window key={id} app={Object.values(Apps).find(a => a.id === id)} onClose={() => closeApp(id)} />
                           ))}
                       </AnimatePresence>
                  </div>

                  {/* Taskbar */}
                  <div className="h-12 bg-slate-800/80 backdrop-blur border-t border-slate-700 flex items-center px-4 gap-4">
                        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-white">W</div>
                        <div className="h-full w-[1px] bg-slate-600 mx-2"></div>
                        {activeWindows.map(id => {
                            const app = Object.values(Apps).find(a => a.id === id);
                            return (
                                <div key={id} className="h-8 px-4 bg-slate-700 rounded flex items-center gap-2 text-slate-200 text-sm">
                                    <app.icon size={14} />
                                    {app.title}
                                </div>
                            )
                        })}
                        <div className="ml-auto text-slate-400 text-xs font-mono">
                            {new Date().toLocaleTimeString()}
                        </div>
                  </div>
              </div>
          </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useThree } from '@react-three/fiber';import { useGLTF } from '@react-three/drei'

export const BurgerModel=(props)=> {

  const [scale, setScale] = useState(1); 
  const { size } = useThree(); 

  useEffect(() => {
    const scaleFactor = Math.max(1.3, Math.min(size.width / 1000, 2)); 
    setScale(scaleFactor);
  }, [size.width]); 
  const { nodes, materials } = useGLTF('/hamburger.glb')
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_2.geometry}
        material={materials.material_0}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={scale}
      />
    </group>
  )
}

useGLTF.preload('/hamburger.glb')








import React, { useRef } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber';
export default function Laptop(props) {
  
  const screenTexture = useTexture('/textures/red.jpg');
  const { nodes, materials } = useGLTF('/models/mac.glb')
  const group = useRef();
  useFrame(()=>
  {
    group.current.rotation.y += 0.005
  })
  return (
    <group ref={group} scale={0.14} {...props} dispose={null}>
      <group position={[0, -0.413, -11.346]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow receiveShadow geometry={nodes.matte.geometry} material={materials.matte}>
          <mesh castShadow receiveShadow geometry={nodes.matte.geometry}>
            <DissolveMaterial
              baseMaterial={
                new THREE.MeshStandardMaterial({ map: screenTexture })
              }
              visible={props.dissolveVisible}
              onFadeOut={props.onFadeOut}
              color="#00e1ff"
            />
          </mesh>
        </mesh>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.back_1.geometry}
          material={materials.blackmatte}
          material-color={props.colors.color}
        >
          <DissolveMaterial
            baseMaterial={materials.blackmatte}
            visible={props.dissolveVisible}
            onFadeOut={props.onFadeOut}
            color="#00e1ff"
          />
        </mesh>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.back_2.geometry}
          material={materials.aluminium}
          material-color={props.colors.color}
        >
          <DissolveMaterial
            baseMaterial={materials.aluminium}
            visible={props.dissolveVisible}
            onFadeOut={props.onFadeOut}
            color="#00e1ff"
          />
        </mesh>
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.body_1.geometry}
        material={materials.aluminium}
        material-color={props.colors.color}
      >
        <DissolveMaterial
          baseMaterial={materials.aluminium}
          visible={props.dissolveVisible}
          onFadeOut={props.onFadeOut}
          color="#ff0000"
        />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.body_2.geometry}
        material={materials.blackmatte}
        material-color={props.colors.color}
      >
        <DissolveMaterial
          baseMaterial={materials.blackmatte}
          visible={props.dissolveVisible}
          onFadeOut={props.onFadeOut}
          color="#ff0000"
        />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/mac.glb')
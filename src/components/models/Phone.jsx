import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import { useFrame } from '@react-three/fiber'

export function Phone({ dissolveVisible, onFadeOut, ...props }) {
  const { nodes, materials } = useGLTF('/models/iphone_12_pro.glb')

  console.log(materials)
  const meshes = Object.values(nodes).filter((node) => node?.isMesh)

   const group = useRef()
      useFrame(() => {
          group.current.rotation.y += 0.005
      })
  return (
    <group position={[0,-1,0]}>
      <group ref={group} scale={0.042} {...props} dispose={null}>
        <group position={[0, -2.588, 2.419]}>
          <group rotation={[Math.PI / 2, 0, 0]}>
            <group rotation={[-Math.PI / 2, 0, 0]} scale={100}>
              {meshes.map((node, i) => (
                <mesh
                  key={i}
                  castShadow
                  receiveShadow
                  geometry={node.geometry}
                  position={node.position}
                  rotation={node.rotation}
                  scale={node.scale}
                  material-color={props.colors.color}
                >
                  <DissolveMaterial
                    baseMaterial={node.material}
                    visible={dissolveVisible}
                    onFadeOut={onFadeOut}
                    color="#222222"
                  />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/iphone_12_pro.glb')

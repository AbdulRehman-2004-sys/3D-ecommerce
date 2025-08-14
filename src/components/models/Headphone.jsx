
import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import { useFrame } from '@react-three/fiber'

export function Headphones(props) {
    const { nodes, materials } = useGLTF('/models/headphones.glb')

     const group = useRef()
        useFrame(() => {
            group.current.rotation.y += 0.005
        })
    return (
        <group ref={group} position={[0,0.4,0]}>
            <group scale={0.0045} {...props} dispose={null}>
                <group rotation={[-Math.PI / 2, 0, 0]} scale={100}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Circle_Plastic_0.geometry}
                        material={materials.Plastic}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Plastic}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#F3C553"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Circle_BlueLight_0.geometry}
                        material={materials.BlueLight}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.BlueLight}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#F3C553"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Circle_OrangeLight_0.geometry}
                        material={materials.OrangeLight}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.OrangeLight}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#F3C553"
                        />
                    </mesh>
                </group>

                <group
                    position={[277.439, -164.932, 0]}
                    rotation={[-Math.PI / 2, -1.13, 0]}
                    scale={[99.883, 80.399, 54.019]}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Circle001_Plastic_0.geometry}
                        material={materials.Plastic}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Plastic}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#F3C553"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Circle001_Lather_0.geometry}
                        material={materials.Lather}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Lather}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#F3C553"
                        />
                    </mesh>
                </group>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Grid_Plastic_0.geometry}
                    material={materials.Plastic}
                    position={[173.761, -115.009, 0]}
                    rotation={[-Math.PI / 2, -1.13, 0]}
                    scale={109.944}
                >
                    <DissolveMaterial
                        baseMaterial={materials.Plastic}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
            </group>
        </group>
    )
}

useGLTF.preload('/models/headphones.glb')
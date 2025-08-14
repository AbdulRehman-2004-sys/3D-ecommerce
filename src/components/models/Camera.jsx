
import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import { useFrame } from '@react-three/fiber'


export function Camera(props) {
    const { nodes, materials } = useGLTF('/models/camera_canon_eos_400d.glb')

    const group = useRef()
    useFrame(() => {
        group.current.rotation.y += 0.005
    })
    return (
        <group ref={group} position={[0, 1, 0]}>
            <group {...props} dispose={null}>
                <group position={[0, 0, -0.009]} scale={0.929}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.cilindro_low1_Cilindro_material_0.geometry}
                        material={materials.Cilindro_material}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Cilindro_material}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#00e1ff"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.cilindro_low1_lambert3_0.geometry}
                        material={materials.lambert3}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.lambert3}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.cilindro_low1_lambert1_0.geometry}
                        material={materials.lambert1}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.lambert1}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.cilindro_low1_lambert4_0.geometry}
                        material={materials.lambert4}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.lambert4}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                </group>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Mid_2_Camara_material_0.geometry}
                    material={materials.Camara_material}
                    position={[0, 0, -0.69]}
                    scale={[2.022, 1.969, 1.256]}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials.Camara_material}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder9_ruleta__0.geometry}
                    material={materials.ruleta}
                    position={[-1.129, 1.083, -0.797]}
                    rotation={[-0.001, 0.019, 0.24]}
                    scale={[0.315, 0.054, 0.315]}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials.ruleta}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder8_ruleta_2_0.geometry}
                    material={materials.ruleta_2}
                    position={[-1.627, 0.788, 0.085]}
                    rotation={[1.56, 0.012, -0.041]}
                    scale={[0.184, 0.029, 0.184]}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials.ruleta_2}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
            </group>
        </group>
    )
}

useGLTF.preload('/models/camera_canon_eos_400d.glb')

import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import { useFrame } from '@react-three/fiber'

useGLTF.preload('/models/apple_watch_series_7_-_free_watch-face_sdctm.glb')

export function Watch(props) {
    // const {colors} = props;

    const { nodes, materials } = useGLTF('/models/apple_watch_series_7_-_free_watch-face_sdctm.glb')

    const group = useRef()
    useFrame(()=>
      {
        group.current.rotation.y += 0.005
      })
    return (

        <group ref={group} position={[0,0.7, 0]}>
            <group scale={55} {...props} dispose={null}>
                <group position={[0.019, 0.026, 0.017]} rotation={[2.622, 0, -Math.PI / 2]} scale={0.001}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_4.geometry}
                        material={materials.Black2}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Black2}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_5.geometry}
                        material={materials['Material.007']}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials['Material.007']}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                </group>
                <group position={[0.001, 0.015, 0.016]} rotation={[1.051, 0, 0]} scale={0.001}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_9.geometry}
                        material={materials['Material.003']}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials['Material.003']}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_10.geometry}
                        material={materials['Material.003']}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials['Material.003']}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                </group>
                <group position={[0.001, 0.015, 0.016]} rotation={[1.051, 0.065, 0]} scale={0.001}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_12.geometry}
                        material={materials.Black_Glossy}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Black_Glossy}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_13.geometry}
                        material={materials.Black_Glossy2}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Black_Glossy2}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_14.geometry}
                        material={materials.Glass_Clear2}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Glass_Clear2}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                </group>
                <group position={[0.001, 0.015, 0.016]} rotation={[1.051, 0, 0]} scale={0.001}>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_18.geometry}
                        material={materials.Black_Glossy}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Black_Glossy}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                    <mesh
                        castShadow
                        receiveShadow
                        geometry={nodes.Object_19.geometry}
                        material={materials.Black_Glossy_TEXT}
                        material-color={props.colors.color}
                    >
                        <DissolveMaterial
                            baseMaterial={materials.Black_Glossy_TEXT}
                            visible={props.dissolveVisible}
                            onFadeOut={props.onFadeOut}
                            color="#ff0000"
                        />
                    </mesh>
                </group>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_7.geometry}
                    material={materials['Material.008']}
                    position={[0.001, 0.015, 0.016]}
                    rotation={[1.051, 0, 0]}
                    scale={0.001}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials['Material.008']}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_16.geometry}
                    material={materials['Material.006']}
                    position={[0.001, 0.015, 0.015]}
                    rotation={[1.051, 0, 0]}
                    scale={0.001}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials['Material.006']}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_21.geometry}
                    material={materials.Material_2034}
                    position={[0.001, 0.014, 0.016]}
                    rotation={[1.051, 0.065, 0]}
                    scale={0.001}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials.Material_2034}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_23.geometry}
                    material={materials.Material_1898}
                    position={[0.001, 0.017, 0.015]}
                    rotation={[1.051, 0, 0]}
                    scale={0.001}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials.Material_1898}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_25.geometry}
                    material={materials['Material.004']}
                    position={[0.003, 0.016, 0.016]}
                    rotation={[1.051, 0, 0]}
                    scale={0.001}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials['Material.004']}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_27.geometry}
                    material={materials['Material.001']}
                    position={[0.001, 0.015, 0.016]}
                    rotation={[1.051, 0, 0]}
                    scale={0.001}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials['Material.001']}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#ff0000"
                    />
                </mesh>
            </group>
        </group>

    )
}

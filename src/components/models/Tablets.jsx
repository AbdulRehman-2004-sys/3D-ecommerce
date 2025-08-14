
import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import { useFrame } from '@react-three/fiber'

export default function Tablets(props) {
    const { nodes, materials } = useGLTF('/models/ipad_pro_12.9_2020.glb')
    console.log(props)
    const group = useRef()
    useFrame(() => {
        group.current.rotation.y += 0.005
    })
    return (
        <group ref={group} position={[0, 1, 0]}>
            <group scale={0.145} {...props} dispose={null}>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Cube002_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[12.647, 11.575, 1.516]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    material-color={props.colors.color}
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Cube003_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[12.647, 10.305, 1.516]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Cube001_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.789, 14.145, 1.032]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.mainbody_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[2.16, 0, -1.227]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.screen_screen_0.geometry}
                    material={materials.screen}
                    position={[2.16, 0, -1.227]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.screen}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.cameraconus2_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[11.464, 11.586, 0.753]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.cameraconus001_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[11.464, 12.626, 0.753]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.flashbody_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.175, 12.899, 0.323]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.flashglass_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.187, 12.9, 0.289]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.camerabody_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.885, 12.1, 0.584]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.cameramainglass_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.982, 12.166, 0.488]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.mic_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.278, 11.2, 0.337]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.sensor_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[10.283, 12.1, 0.317]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Cube008_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[11.488, 12.62, 0.649]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Cube009_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[11.488, 11.58, 0.649]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Sphere001_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[11.447, 11.58, 0.809]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={70}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Sphere002_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[11.447, 12.62, 0.809]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={70}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Cube005_mainbody_0.geometry}
                    material={materials.mainbody}
                    position={[2.16, -13.9, -1.227]}
                    rotation={[-Math.PI / 2, 0, 2.886]}
                    scale={100}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.mainbody}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
                <mesh
                    castShadow
                    receiveShadow
                    geometry={nodes.Apple001_logo_0.geometry}
                    material={materials.logo}
                    position={[2.168, -1.5, -1.258]}
                    rotation={[Math.PI, 0.255, -Math.PI]}
                    scale={1.016}
                    
                >
                    <DissolveMaterial
                        baseMaterial={materials.logo}
                        visible={props.dissolveVisible}
                        onFadeOut={props.onFadeOut}
                        color="#F3C553"
                    />
                </mesh>
            </group>
        </group>
    )
}

useGLTF.preload('/models/ipad_pro_12.9_2020.glb')
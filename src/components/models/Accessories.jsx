
import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { DissolveMaterial } from '../canvas/DissolveMaterial'
import { useFrame } from '@react-three/fiber'

export function Accessories(props) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('/models/airpods_pro.glb')
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    // Automatically play the first animation
    if (names.length > 0) {
      const action = actions[names[0]]
      if (action) {
        action.reset().fadeIn(0.5).play()
      }
    }
  }, [actions, names])

  useFrame(() => {
    group.current.rotation.y += 0.005
  })
  return (
    <group position={[0, 1.6, 0]}>
      <group scale={0.8} ref={group} {...props} dispose={null}>
        <group name="Sketchfab_Scene">
          <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
            <group
              name="68ca2410a90c4a1286ad63120c4f69d6fbx"
              rotation={[Math.PI / 2, 0, 0]}
              scale={0.01}>
              <group name="Object_2">
                <group name="RootNode">
                  <group
                    name="CINEMA_4D_Editor"
                    position={[-60.495, 563.11, -830.902]}
                    rotation={[0, -1.348, -0.121]}>
                    <group name="Object_5" />
                  </group>
                  <group name="Case_1" position={[159.973, -13.834, -67.482]}>
                    <group
                      name="Cylinder_1"
                      position={[-16.23, -14.102, 153.845]}
                      rotation={[Math.PI / 2, 0, 0]}>
                      <mesh
                        name="Cylinder_1_Mat4_0"
                        castShadow
                        receiveShadow
                        geometry={nodes.Cylinder_1_Mat4_0.geometry}
                        material={materials['Mat.4']}
                        material-color={props.colors.color}
                      >
                        <DissolveMaterial
                          baseMaterial={materials['Mat.4']}
                          visible={props.dissolveVisible}
                          onFadeOut={props.onFadeOut}
                          color="#00e1ff"
                        />
                      </mesh>
                    </group>
                    <group
                      name="Cylinder_2"
                      position={[-16.264, -83.845, -17.404]}
                      rotation={[Math.PI / 2, 0, 0]}>
                      <mesh
                        name="Cylinder_2_Mat1_0"
                        castShadow
                        receiveShadow
                        geometry={nodes.Cylinder_2_Mat1_0.geometry}
                        material={materials['Mat.1']}
                        material-color={props.colors.color}
                      >
                        <DissolveMaterial
                          baseMaterial={materials['Mat.1']}
                          visible={props.dissolveVisible}
                          onFadeOut={props.onFadeOut}
                          color="#00e1ff"
                        />
                      </mesh>
                    </group>
                    <group name="Subdivision_Surface_4" position={[-13.332, 27.934, -32.438]}>
                      <mesh
                        name="Subdivision_Surface_4_Mat5_0"
                        castShadow
                        receiveShadow
                        geometry={nodes.Subdivision_Surface_4_Mat5_0.geometry}
                        material={materials['Mat.5']}
                      >
                        <DissolveMaterial
                          baseMaterial={materials['Mat.5']}
                          visible={props.dissolveVisible}
                          onFadeOut={props.onFadeOut}
                          color="#00e1ff"
                        />
                      </mesh>
                    </group>
                    <group name="Lid" position={[46.866, 33.584, -17.64]}>
                      <group name="Subdivision_Surface" position={[-64.137, -11.972, 84.972]}>
                        <group name="Symmetry" position={[1.183, 67.383, -0.024]}>
                          <group name="Null" position={[-64.892, -2.62, 0.625]}>
                            <group
                              name="Subdivision_Surface_3"
                              position={[67.647, -58.943, -100.522]}>
                              <mesh
                                name="Subdivision_Surface_3_Mat5_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Subdivision_Surface_3_Mat5_0.geometry}
                                material={materials['Mat.5']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.5']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group name="Subdivision_Surface_1" position={[64.477, -53.231, -97.234]}>
                              <mesh
                                name="Subdivision_Surface_1_Mat1_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Subdivision_Surface_1_Mat1_0.geometry}
                                material={materials['Mat.1']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.1']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group name="Boole_1" position={[64.892, 2.62, -0.625]}>
                              <mesh
                                name="Boole_1_Mat1_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Boole_1_Mat1_0.geometry}
                                material={materials['Mat.1']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.1']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group
                              name="Boole_1_2"
                              position={[-64.892, -0.205, 0.625]}
                              rotation={[-Math.PI, 0, 0]}>
                              <mesh
                                name="Boole_1_2_Mat1_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Boole_1_2_Mat1_0.geometry}
                                material={materials['Mat.1']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.1']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group
                              name="Boole"
                              position={[-9.551, -63.303, -69.835]}
                              rotation={[-Math.PI, 0, 0]}>
                              <mesh
                                name="Boole_Mat5_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Boole_Mat5_0.geometry}
                                material={materials['Mat.5']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.5']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                          </group>
                        </group>
                      </group>
                    </group>
                    <group name="Subdivision_Surface_1_2" position={[-17.271, 22.114, 67.482]}>
                      <group name="Symmetry_2" position={[1.007, -127.997, 0]}>
                        <group name="Null_2" position={[0, 3.139, 0]}>
                          <group name="Boole_2">
                            <mesh
                              name="Boole_2_Mat1_0"
                              castShadow
                              receiveShadow
                              geometry={nodes.Boole_2_Mat1_0.geometry}
                              material={materials['Mat.1']}
                            >
                              <DissolveMaterial
                                baseMaterial={materials['Mat.1']}
                                visible={props.dissolveVisible}
                                onFadeOut={props.onFadeOut}
                                color="#00e1ff"
                              />
                            </mesh>
                          </group>
                          <group name="Boole_2_2">
                            <mesh
                              name="Boole_2_2_Mat5_0"
                              castShadow
                              receiveShadow
                              geometry={nodes.Boole_2_2_Mat5_0.geometry}
                              material={materials['Mat.5']}
                            >
                              <DissolveMaterial
                                baseMaterial={materials['Mat.5']}
                                visible={props.dissolveVisible}
                                onFadeOut={props.onFadeOut}
                                color="#00e1ff"
                              />
                            </mesh>
                          </group>
                          <group name="Boole_3" position={[-15.854, -124.595, 1.676]}>
                            <mesh
                              name="Boole_3_Mat10_0"
                              castShadow
                              receiveShadow
                              geometry={nodes.Boole_3_Mat10_0.geometry}
                              material={materials['Mat.10']}
                            >
                              <DissolveMaterial
                                baseMaterial={materials['Mat.10']}
                                visible={props.dissolveVisible}
                                onFadeOut={props.onFadeOut}
                                color="#00e1ff"
                              />
                            </mesh>
                          </group>
                          <group name="Boole_1_3">
                            <mesh
                              name="Boole_1_3_Mat1_0"
                              castShadow
                              receiveShadow
                              geometry={nodes.Boole_1_3_Mat1_0.geometry}
                              material={materials['Mat.1']}
                            >
                              <DissolveMaterial
                                baseMaterial={materials['Mat.1']}
                                visible={props.dissolveVisible}
                                onFadeOut={props.onFadeOut}
                                color="#00e1ff"
                              />
                            </mesh>
                          </group>
                        </group>
                      </group>
                    </group>
                  </group>
                  <group name="Airpods" position={[142.702, 12.327, 15.299]} rotation={[0.262, 0, 0]}>
                    <group name="Subdivision_Surface_2">
                      <group
                        name="Null_1"
                        position={[107.309, -30.083, 38.211]}
                        rotation={[-0.126, 0.357, 0.3]}>
                        <group
                          name="Subdivision_Surface_3_2"
                          position={[61.726, -36.231, -0.831]}
                          rotation={[-0.849, -0.682, -0.441]}>
                          <group
                            name="Null_3"
                            position={[-8.049, 13.968, 7.544]}
                            rotation={[-0.052, -0.118, -0.172]}>
                            <group name="Cube_1" rotation={[0.583, 0.696, -0.4]}>
                              <mesh
                                name="Cube_1_Mat3_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Cube_1_Mat3_0.geometry}
                                material={materials['Mat.3']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.3']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group name="Cube_1_2" rotation={[0.583, 0.696, -0.4]}>
                              <mesh
                                name="Cube_1_2_Speaker_Grille_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Cube_1_2_Speaker_Grille_0.geometry}
                                material={materials.Speaker_Grille}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials.Speaker_Grille}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group name="Cube_2" rotation={[0.583, 0.696, -0.4]}>
                              <mesh
                                name="Cube_2_Mat1_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Cube_2_Mat1_0.geometry}
                                material={materials['Mat.1']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.1']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group name="Cube_4" rotation={[0.415, 0.678, -0.207]}>
                              <mesh
                                name="Cube_4_Mat9_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Cube_4_Mat9_0.geometry}
                                material={materials['Mat.9']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.9']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                            <group
                              name="Cube"
                              position={[-13.101, 58.786, 36.211]}
                              rotation={[0.583, 0.696, -0.4]}>
                              <mesh
                                name="Cube_Mat3_0"
                                castShadow
                                receiveShadow
                                geometry={nodes.Cube_Mat3_0.geometry}
                                material={materials['Mat.3']}
                              >
                                <DissolveMaterial
                                  baseMaterial={materials['Mat.3']}
                                  visible={props.dissolveVisible}
                                  onFadeOut={props.onFadeOut}
                                  color="#00e1ff"
                                />
                              </mesh>
                            </group>
                          </group>
                        </group>
                        <group
                          name="Subdivision_Surface_3_3"
                          position={[20.907, 34.123, -41.304]}
                          rotation={[2.41, 0.118, 1.72]}>
                          <group
                            name="Capsule"
                            position={[1.873, -0.276, -2.419]}
                            rotation={[0.072, 0.026, 0.041]}>
                            <mesh
                              name="Capsule_Mat2_0"
                              castShadow
                              receiveShadow
                              geometry={nodes.Capsule_Mat2_0.geometry}
                              material={materials['Mat.2']}
                            >
                              <DissolveMaterial
                                baseMaterial={materials['Mat.2']}
                                visible={props.dissolveVisible}
                                onFadeOut={props.onFadeOut}
                                color="#00e1ff"
                              />
                            </mesh>
                          </group>
                        </group>
                        <group
                          name="Cylinder"
                          position={[-27.293, 31.101, -49.812]}
                          rotation={[2.429, 0.098, 1.794]}>
                          <mesh
                            name="Cylinder__0"
                            castShadow
                            receiveShadow
                            geometry={nodes.Cylinder__0.geometry}
                            material={materials.Cylinder__0}
                          >
                            <DissolveMaterial
                              baseMaterial={materials.Cylinder__0}
                              visible={props.dissolveVisible}
                              onFadeOut={props.onFadeOut}
                              color="#00e1ff"
                            />
                          </mesh>
                        </group>
                      </group>
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/airpods_pro.glb')

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Experience } from "./Experience";
import { Suspense } from "react";
import { Html, Loader } from "@react-three/drei";

function Main(props) {
  return (
    <Canvas shadows camera={{ position: [3, 3, 5], fov: 42 }} className="z-10">
      {/* <color attach="background" args={["#ececec"]} /> */}
      {/* <ambientLight intensity={1} /> */}
      {/* <directionalLight position={[-5, 5, -5]} intensity={1} /> */}
      <Suspense fallback={<Loading/>}>
        <Experience color={props.clr} setColor ={props.setClr}/>
      </Suspense>
      {/* <EffectComposer>
        <Bloom luminanceThreshold={1} intensity={1.25} mipmapBlur />
      </EffectComposer> */}
    </Canvas>
  );
}

export default Main;

const Loading = ()=>
{
  return(
    <Html>
      <Loader/>
    </Html>
  )
}
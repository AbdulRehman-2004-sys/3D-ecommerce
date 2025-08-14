import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { useControls } from "leva";
import { useContext, useState } from "react";

import { Phone } from "../models/Phone"
import { Watch } from "../models/Watch"
import { Camera } from "../models/Camera"
import Laptop  from "../models/Laptop"
import Tablets from "../models/Tablets"
import { Accessories } from "../models/Accessories"
import { Headphones } from "../models/Headphone";
import {Context} from "../../context/Contex"

export const Experience = (props) => {
    
    const {current} = useContext(Context);
    const [visibleItem, setVisibleItem] = useState(current);
    const onFadeOut = () => setVisibleItem(current);

    return (
        <>
            <OrbitControls />
            {visibleItem === "all" && (
                <Watch
                    position-y={-1}
                    dissolveVisible={current === "all"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}
            {visibleItem === "cameras" && (
                <Camera
                    position-y={-1}
                    dissolveVisible={current === "cameras"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}
            {visibleItem === "tablets" && (
                <Tablets
                    position-y={-1}
                    dissolveVisible={current === "tablets"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}
            {visibleItem === "accessories" && (
                <Accessories
                    position-y={-1}
                    dissolveVisible={current === "accessories"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}

            {visibleItem === "laptops" && (
                <Laptop
                    position-y={-1}
                    dissolveVisible={current === "laptops"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}
            {visibleItem === "phones" && (
                <Phone
                    position-y={-1}
                    dissolveVisible={current === "phones"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}
            {visibleItem === "headphones" && (
                <Headphones
                    position-y={-1}
                    dissolveVisible={current === "headphones"}
                    onFadeOut={onFadeOut}
                    colors={props}
                />
            )}

            <Environment preset="sunset" />
            {/* <ContactShadows position-y={-1} /> */}
        </>
    );
};

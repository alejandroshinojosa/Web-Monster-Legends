import { useEffect, useRef } from "react";

export default function MonsterSprite({ monster }) {
    const canvasRef = useRef();

    useEffect(() => {
        console.log(monster);
        console.log(monster.name);
        let timer;

        async function load() {
            const basePath =
                `http://localhost:3001/monsters/${monster.name}`;

            const jsonUrl =
                `http://localhost:3001/monsters/${monster.name}.json`;


            console.log("JSON URL:", jsonUrl);
            const spriteData = await fetch(
                `http://localhost:3001/monsters/${monster.name}/${monster.name}.json`
            ).then((r) => r.json());
            console.log(spriteData);
            console.log(spriteData.frames.length);

            const img = new Image();

            const imageUrl =
                `http://localhost:3001/monsters/${monster.name}.png`;

            console.log("IMAGE URL:", imageUrl);

            img.src =
                `http://localhost:3001/monsters/${monster.name}/${monster.name}.png`;

            img.onload = () => {
                const canvas = canvasRef.current;
                const ctx = canvas.getContext("2d");

                let frameIndex = 0;

                timer = setInterval(() => {
                    const frame =
                        spriteData.frames[frameIndex];

                    canvas.width = frame.w * 4;
                    canvas.height = frame.h * 4;

                    ctx.clearRect(
                        0,
                        0,
                        canvas.width ,
                        canvas.height
                    );

                    ctx.drawImage(
                        img,
                        frame.x,
                        frame.y,
                        frame.w,
                        frame.h,
                        0,
                        0,
                        frame.w *4,
                        frame.h *4
                    );

                    frameIndex =
                        (frameIndex + 1) %
                        spriteData.frames.length;
                }, 1000 / spriteData.meta.fps);
            };
        }

        if (monster?.name) {
            load();
        }

        return () => clearInterval(timer);
    }, [monster]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                width: "300px",
                height: "400px",
                display: "block",
                margin: "0 auto",
            }}
        />
    );
}
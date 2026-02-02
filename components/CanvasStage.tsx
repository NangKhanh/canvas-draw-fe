'use client';

import { Stage, Layer, Rect } from 'react-konva';
import { useState } from 'react';

export default function CanvasStage() {
  const [shapes, setShapes] = useState([
    {
      id: '1',
      x: 100,
      y: 100,
      width: 120,
      height: 80,
      fill: 'skyblue',
    },
  ]);

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        {shapes.map((shape) => (
          <Rect
            key={shape.id}
            {...shape}
            draggable
            onDragEnd={(e) => {
              setShapes((prev) =>
                prev.map((s) =>
                  s.id === shape.id
                    ? {
                        ...s,
                        x: e.target.x(),
                        y: e.target.y(),
                      }
                    : s
                )
              );
            }}
          />
        ))}
      </Layer>
    </Stage>
  );
}

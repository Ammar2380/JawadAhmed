import React, { useEffect, useState, useRef } from "react";

const Data = () => {
  const svgRef = useRef();
  const [toggle, setToggle] = useState(true);

  // Run interval only once
  useEffect(() => {
    const interval = setInterval(() => {
      setToggle(false);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const width = svg.clientWidth;
    const height = svg.clientHeight;

    const nodes = [];
    const numNodes = 35;

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3 + 1.5,
        dx: Math.random() * 1 - 0.5,
        dy: Math.random() * 1 - 0.5,
      });
    }

    const ns = "http://www.w3.org/2000/svg";

    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const line = document.createElementNS(ns, "line");
            line.setAttribute("x1", nodes[i].x);
            line.setAttribute("y1", nodes[i].y);
            line.setAttribute("x2", nodes[j].x);
            line.setAttribute("y2", nodes[j].y);
            line.setAttribute("stroke", "white");
            line.setAttribute(
              "stroke-opacity",
              (1 - dist / 100).toFixed(2)
            );
            svg.appendChild(line);
          }
        }
      }

      for (const node of nodes) {
        const circle = document.createElementNS(ns, "circle");
        circle.setAttribute("cx", node.x);
        circle.setAttribute("cy", node.y);
        circle.setAttribute("r", node.r);
        circle.setAttribute("fill", "white");
        svg.appendChild(circle);
      }
    }

    function update() {
      for (const node of nodes) {
        node.x += node.dx;
        node.y += node.dy;

        if (node.x < 0 || node.x > width) node.dx *= -1;
        if (node.y < 0 || node.y > height) node.dy *= -1;
      }

      draw();
      requestAnimationFrame(update);
    }

    update();
  }, []);

  return (
    <div className="relative w-full h-[500px] md:h-[570px] bg-black overflow-hidden flex items-center justify-center">
      {/* Background SVG */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        preserveAspectRatio="none"
      />

      {/* Text Section */}
      {toggle && (
        <div
          className={`relative z-20 text-white text-center px-4 transition-all duration-700 ease-in-out transform ${
            toggle
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold leading-snug">
            Empowered by data,
            <br /> led by insights.
          </h1>
        </div>
      )}
    </div>
  );
};

export default Data;

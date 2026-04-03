import { useState } from 'react'
import { scaleBand, scaleLinear } from "d3";
import './App.css'

const data = [
  { count: 6, name: "Hantavirus" },
  { count: 7, name: "Tularemia" },
  { count: 7, name: "Dengue" },
  { count: 9, name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
].reverse();

const grid = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

const width = 650;
const height = 300;
const margin = { top: 110, right: 20, bottom: 50, left: 20 };

export default function App() {
  const xScale = scaleLinear()
    .domain([0, 60])
    .range([margin.left, width]);

  const yScale = scaleBand()
    .domain(data.map(d => d.name))
    .range([0 + margin.top, height + margin.top])
    .padding(0.3);

  const redline = (
    <line
      x1={margin.left}
      y1={5}
      x2={margin.left + width * 0.6}
      y2={5}
      stroke="#e3120b"
      strokeWidth={2}
    />
  );

  const redrect = (
    <rect x={margin.left} y="5" width="30" height="7" fill="#e3120b" />
  );

  const title = <text
        x={margin.left}
        y={40}
        textAnchor="start"
        fontSize={20}
        fontWeight={800}
      >Escape artists</text>

  const subtitle = <text
        x={margin.left}
        y={65}
        textAnchor="start"
        fontSize={14}
        fontWeight={400}
      >Number of laboratory-acquired infections, 1970-2021</text>

  const zeroline = <line x1={margin.left} y1={0 + margin.top} x2={margin.left} y2={height + margin.top} stroke="black" />

  const gridlines = grid.map((d, i) => (
        <g key={i}>
          <line
            x1={xScale(d)}
            y1={0 + margin.top}
            x2={xScale(d)}
            y2={height + margin.top}
            stroke="rgb(128, 128, 128)"
            opacity="0.2"
        />
        <text
            x={xScale(d)}
            y={margin.top}
            textAnchor="middle"
            dy="-5px"
            fontSize={12}
            fontWeight={400}
        >{d}</text>
        </g>
      ))

  const bars = data.map((d, i) => (
        <rect
          key={i}
          x={margin.left}
          y={yScale(d.name) }
          width={xScale(d.count)}
          height={yScale.bandwidth()}
          fill="rgb(7, 111, 162)"
        />
      ))

  const labels = data.map((d, i) => (
        <text
          key={i}
          x={d.count > 7 ? margin.left + 5 : margin.left + xScale(d.count) + 5}
          y={yScale(d.name) + yScale.bandwidth() / 2 }
          textAnchor="start"
          dy="0.35em"
          fontSize={12}
          fontWeight={400}
          fill={d.count > 7 ? "white" : "rgb(7, 111, 162)"}
        >
        {d.name}
      </text>
      ))

    const credits = <text
        x={margin.left}
        y={margin.top + height + 15 }
        textAnchor="start"
        fontSize={11}
        fontWeight={400}
        fill="rgb(128, 128, 128)"
      >Sources: Laboratory-Acquired Infection Database; American Biological Safety Association</text>

    const economist = <text
        x={margin.left}
        y={margin.top + height + 30 }
        textAnchor="start"
        fontSize={11}
        fontWeight={400}
        fill="rgb(128, 128, 128)"
      >The Economist</text>

  return (

      <svg width={width} height={height + margin.top + margin.bottom}>
        
      {redline}

      {redrect}

      {title}

      {subtitle}

      {zeroline}

      {gridlines}

      {bars}

      {labels}

      {credits}

      {economist}

    </svg>
  );
}
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const score = data.riskScore;
    
    // Determine color based on score thresholds
    let textColor = 'text-green-500';
    
    if (score >= 70) {
      textColor = 'text-red-500';
    } else if (score >= 40) {
      textColor = 'text-yellow-500';
    }

    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-2xl min-w-[200px]">
        <h4 className="text-white font-bold mb-3">{label}</h4>
        
        <div className="space-y-1">
          <p className="text-slate-300 text-sm">
            <span className="font-semibold">Risk Score:</span> <span className={`font-bold ${textColor}`}>{score}</span>
          </p>
          <p className="text-slate-300 text-sm">
            <span className="font-semibold">Reason:</span> {data.reason}
          </p>
        </div>
      </div>
    );
  }
  return null;
};

// Custom Dot to colorize based on risk
const CustomDot = (props) => {
  const { cx, cy, payload } = props;
  const score = payload.riskScore;
  
  let fill = '#22c55e'; // green 500
  if (score >= 70) {
    fill = '#ef4444'; // red 500
  } else if (score >= 40) {
    fill = '#eab308'; // yellow 500
  }

  return (
    <circle cx={cx} cy={cy} r={6} fill="#0f172a" stroke={fill} strokeWidth={3} />
  );
};

const CustomActiveDot = (props) => {
  const { cx, cy, payload } = props;
  const score = payload.riskScore;
  
  let fill = '#22c55e'; 
  if (score >= 70) fill = '#ef4444';
  else if (score >= 40) fill = '#eab308';

  return (
    <circle cx={cx} cy={cy} r={8} fill={fill} stroke="#ffffff" strokeWidth={2} />
  );
};

const RiskTimelineChart = ({ timelineData }) => {
  if (!timelineData || timelineData.length === 0) return null;

  return (
    <div className="relative z-10 w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={timelineData}
          margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          
          <XAxis 
            dataKey="week" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            dy={10}
          />
          
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            dx={-10}
            domain={[0, 100]}
            ticks={[0, 30, 40, 70, 100]}
          />
          
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2, strokeDasharray: '4 4' }} 
          />
          
          <Line 
            type="monotone" 
            dataKey="riskScore" 
            stroke="#64748b" // Base line color
            strokeWidth={3}
            dot={<CustomDot />}
            activeDot={<CustomActiveDot />}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskTimelineChart;

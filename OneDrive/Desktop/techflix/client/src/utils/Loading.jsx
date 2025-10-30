import React from 'react'

const Loading = () => { 
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#10141e",
      }}
    >
      <svg width="48" height="48" viewBox="0 0 50 50" aria-hidden>
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="31.4 31.4"
          strokeLinecap="round"
          color="white"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            repeatCount="indefinite"
            dur="1s"
            from="0 25 25"
            to="360 25 25"
          />
        </circle>
      </svg>
      <span style={{ marginLeft: 12 }}>Loading...</span>
    </div>
  );
}

export default Loading
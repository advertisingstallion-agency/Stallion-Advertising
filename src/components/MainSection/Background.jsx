import React from 'react';

function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0c0d]">
      <div className="absolute inset-0 bg-linear-to-br from-[#0a0c0d] via-[#14171a] to-[#0a0c0d]"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-[#65891c]/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-40 left-20 w-96 h-96 bg-[#bafc0c]/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(#bafc0c 1px, transparent 1px), linear-gradient(90deg, #bafc0c 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>
    </div>
  );
}

export default Background;

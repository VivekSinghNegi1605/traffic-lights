const trafficConfig = {
  red: {
    duration: 5000,
    next: "green",
    activeClass: "bg-red-500 shadow-red-500/50",
  },
  yellow: {
    duration: 2000,
    next: "red",
    activeClass: "bg-yellow-400 shadow-yellow-400/50",
  },
  green: {
    duration: 3000,
    next: "yellow",
    activeClass: "bg-green-500 shadow-green-500/50",
  },
};

export default trafficConfig;

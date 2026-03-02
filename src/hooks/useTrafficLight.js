import { useEffect, useRef, useState } from "react";
import trafficConfig from "../data/trafficConfig";

const useTrafficLight = () => {
  const [activeLight, setActiveLight] = useState("red");
  const [timeLeft, setTimeLeft] = useState(trafficConfig.red.duration);

  const activeRef = useRef(activeLight);

  useEffect(() => {
    activeRef.current = activeLight;
  }, [activeLight]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1000) {
          const next = trafficConfig[activeRef.current].next;
          setActiveLight(next);
          return trafficConfig[next].duration;
        }
        return prev - 1000;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return { activeLight, timeLeft };
};

export default useTrafficLight;

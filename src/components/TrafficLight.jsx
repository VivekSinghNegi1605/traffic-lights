import useTrafficLight from "../hooks/useTrafficLight";
import trafficConfig from "../data/trafficConfig";

const TrafficLight = () => {
  const { activeLight, timeLeft } = useTrafficLight();

  return (
    <div className="w-30 mx-auto">
      <div className="py-6 flex flex-col gap-5 justify- items-center bg-gray-800 mx-auto rounded-3xl">
        {Object.entries(trafficConfig).map(([light, config]) => (
          <div
            key={light}
            className={`w-20 h-20 rounded-full ${
              activeLight === light ? config.activeClass : "bg-gray-700"
            }`}
          />
        ))}
      </div>

      <div className="mt-6 text-center text-2xl font-semibold">
        {Math.floor(timeLeft / 1000)} second
      </div>
    </div>
  );
};

export default TrafficLight;

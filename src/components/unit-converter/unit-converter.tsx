import { useState, type ChangeEvent } from "react";

const UnitConverter = () => {
  const [meters, setMeters] = useState<string>("");
  const [feet, setFeet] = useState<string>("");

  const [celsius, setCelsius] = useState<string>("");
  const [fahrenheit, setFahrenheit] = useState<string>("");

  const [kg, setKg] = useState<string>("");
  const [lbs, setLbs] = useState<string>("");

  /**
   * Generic handler for number conversions
   */
  const handleNumberChange =
    (
      setter: (v: string) => void,
      otherSetter: (v: string) => void,
      convert: (n: number) => number
    ) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setter(val);

        if (val === "") {
          otherSetter("");
          return;
        }

        const num = Number(val);
        if (isNaN(num)) return;

        otherSetter(convert(num).toFixed(3));
      };

  return (
    <div className="max-w-md mx-auto p-6 space-y-8 text-gray-800 bg-white rounded-2xl shadow-lg p-8">
      {/* Meters ↔ Feet */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Meters ↔ Feet</h2>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            className="border p-2 rounded"
            placeholder="Meters"
            value={meters}
            onChange={handleNumberChange(
              setMeters,
              setFeet,
              (m) => m * 3.28084
            )}
          />
          <input
            type="number"
            className="border p-2 rounded"
            placeholder="Feet"
            value={feet}
            onChange={handleNumberChange(
              setFeet,
              setMeters,
              (f) => f / 3.28084
            )}
          />
        </div>
      </section>

      {/* Celsius ↔ Fahrenheit */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Celsius ↔ Fahrenheit</h2>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            className="border p-2 rounded"
            placeholder="°C"
            value={celsius}
            onChange={handleNumberChange(
              setCelsius,
              setFahrenheit,
              (c) => (c * 9) / 5 + 32
            )}
          />
          <input
            type="number"
            className="border p-2 rounded"
            placeholder="°F"
            value={fahrenheit}
            onChange={handleNumberChange(
              setFahrenheit,
              setCelsius,
              (f) => ((f - 32) * 5) / 9
            )}
          />
        </div>
      </section>

      {/* Kilograms ↔ Pounds */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Kilograms ↔ Pounds</h2>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            className="border p-2 rounded"
            placeholder="kg"
            value={kg}
            onChange={handleNumberChange(
              setKg,
              setLbs,
              (k) => k * 2.20462
            )}
          />
          <input
            type="number"
            className="border p-2 rounded"
            placeholder="lbs"
            value={lbs}
            onChange={handleNumberChange(
              setLbs,
              setKg,
              (l) => l / 2.20462
            )}
          />
        </div>
      </section>
    </div>
  );
}

export default UnitConverter;
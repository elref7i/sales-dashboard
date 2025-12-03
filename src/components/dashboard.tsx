import { useEffect, useState } from "react";
import { Chart, type AxisOptions } from "react-charts";
import supabase from "../supabase-client";

interface salesType {
  id: number;
  name: string;
  sum: number;
}

interface chartType {
  primary: string;
  secondary: number;
}
export default function Dashboard() {
  // Sates
  const [metrics, setMetrics] = useState<salesType[]>([]);

  // metrics to chart data {primary : "name", secondary : "sum"}

  //* chart data must be => [{data:[]}]
  const chartData = [
    {
      data: metrics?.map((metric) => {
        return { primary: metric.name, secondary: metric.sum };
      }),
    },
  ];

  const primaryAxis: AxisOptions<chartType> = {
    getValue: (d) => d.primary,
    scaleType: "band",
    innerBandPadding: 0.2,
    outerBandPadding: 0.2,
    position: "bottom",
  };

  // secondary axes
  const secondaryAxes: AxisOptions<chartType>[] = [
    {
      getValue: (d) => d.secondary,
      scaleType: "linear",
      min: 0,
      max: y_max(),
      elementType: "bar",
    },
  ];

  function y_max() {
    if (metrics!.length > 0) {
      const maxSum = Math.max(...metrics!.map((m) => m.sum));
      return maxSum + 2000;
    }
    return 5000;
  }
  // Functions
  async function fetchMetrics() {
    try {
      const { error, data: payload } = await supabase
        .from("sales_deals")
        .select(
          `
        id,
      name,
      value.sum()
      `
        );
      if (error) {
        throw error;
      }
      setMetrics(payload);
    } catch (error) {
      console.error("there is an error", error);
    }
  }

  // Effects
  useEffect(() => {
    fetchMetrics();
  }, []);

  if (metrics.length === 0) return <p>loading</p>;

  return (
    <div>
      <ul>
        {metrics.map((rep) => (
          <li key={rep.id}>
            <h2>{rep.name}</h2>
            <p>{rep.sum}</p>
          </li>
        ))}
      </ul>
      <div className="chart-container">
        <Chart
          options={{
            data: chartData,
            primaryAxis,
            secondaryAxes,
            // type: "bar",
            defaultColors: ["#58d675"],
            tooltip: {
              show: false,
            },
          }}
        />
      </div>
    </div>
  );
}

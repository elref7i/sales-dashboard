import { useEffect, useState } from "react";
import supabase from "../supabase-client";

interface salesType {
  id: number;
  name: string;
  sum: number;
}
export default function Dashboard() {
  const [metrics, setMetrics] = useState<salesType[] | null>(null);

  async function fetchMetrics() {
    try {
      const { error, data } = await supabase.from("sales_deals").select(
        `
        id,
      name,
      value.sum()
      `
      );
      if (error) {
        throw error;
      }
      setMetrics(data);
      console.log(data);
    } catch (error) {
      console.error("there is an error", error);
    }
  }
  useEffect(() => {
    fetchMetrics();
  }, []);

  if (!metrics) return <p>loading</p>;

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
    </div>
  );
}

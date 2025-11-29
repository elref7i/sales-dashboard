import { useEffect } from "react";
import supabase from "../supabase-client";

// fetch data

const response = async () => {
  const { data, error } = await supabase
    .from("sales_deals")
    .select(`name,value`)
    .order("value", { ascending: false })
    .limit(1);

  console.log(data);
  console.log(error);
  return data;
};

export default function Header() {
  useEffect(() => {
    response();
  }, []);
  return <div>header</div>;
}

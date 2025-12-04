import { useEffect } from "react";
import supabase from "../supabase-client";

// fetch data

const response = async () => {
  try {
    const { data, error } = await supabase
      .from("sales_deals")
      .select(`name,value`)
      .order("value", { ascending: false })
      .limit(1);

    if (error) throw error;
    return data;
  } catch (error) {
    console.log(error);
  }
};

export default function Header() {
  useEffect(() => {
    response();
  }, []);
  return <div>header</div>;
}

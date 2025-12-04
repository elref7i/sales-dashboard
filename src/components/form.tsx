import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface FormDashboardProps {
  metrics: salesType[];
}

export default function FormDashboard({ metrics }: FormDashboardProps) {
  const optionsSelect = () => {
    return metrics.map((m: salesType) => (
      <SelectItem
        key={m.name}
        value={m.name}
      >
        {m.name}
      </SelectItem>
    ));
  };
  return (
    <>
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select Name" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Names</SelectLabel>
            {optionsSelect()}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Input
        type="number"
        placeholder="deal"
      />
      <Button>Add Deal</Button>
    </>
  );
}

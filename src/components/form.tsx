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
import { useActionState } from "react";

interface FormDashboardProps {
  metrics: salesType[];
}

export default function FormDashboard({ metrics }: FormDashboardProps) {
  //State action
  const [error, submitAction, isPending] = useActionState(
    async (pre, formData) => {
      const newDeal = {
        name: formData.get("name"),
        value: formData.get("value"),
      };
      console.log(newDeal);
      return null;
    },
    null
  );

  //  Select Options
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
      <form
        className="flex justify-between p-5 gap-2 items-center w-full"
        aria-label="add new sales deal"
        aria-describedby="from-description"
        action={submitAction}
      >
        <Select
          name="name"
          defaultValue={metrics[0]?.name || ""}
        >
          <SelectTrigger
            className="w-[180px]"
            disabled={error ? true : false}
          >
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
          id="deal-value"
          type="number"
          placeholder="value"
          name="value"
          defaultValue={0}
        />
        <Button
          className="bg-green-400"
          type="submit"
        >
          {isPending ? "Adding..." : "Add Deal"}
        </Button>
      </form>
      {error && (
        <div
          role="alert"
          className="error-message"
        >
          {error.message}
        </div>
      )}
    </>
  );
}

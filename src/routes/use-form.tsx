import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/use-form")({
  component: App,
});

function useForm({ initValue }: { initValue: Record<string, string> }) {
  const [values, setValues] = useState<Record<string, string>>(initValue);

  const [touched, setTouched] = useState<Record<string, boolean>>(
    Object.fromEntries(Object.entries(initValue).map(([key]) => [key, false])),
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
    setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    const { name } = e.target;
    setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));
  }

  function getFieldProps(name: string) {
    return {
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
    };
  }

  return {
    values,
    touched,
    handleChange,
    handleBlur,
    getFieldProps,
  };
}

function App() {
  const form = useForm({
    initValue: {
      firstName: "ab",
      lastName: "",
    },
  });

  return (
    <div>
      <input {...form.getFieldProps("firstName")} />

      <br />
      <br />

      <input {...form.getFieldProps("lastName")} />
    </div>
  );
}

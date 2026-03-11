"use client";

import {  useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  analyzeFormSchema,
  AnalyzeFormValues,
} from "@/lib/schemas/analyzeForm.schema";
import { ControlledTextAreaField } from "../ui/controlled-text-area-field";
import { ControlledSelectField } from "../ui/controlled-select-field";
import { seniorityOptionsList } from "@/lib/constants/analyse-jd-form-Data";
import { SubmitButton } from "./submit-button";
import { useAnalyseJd } from "@/hooks/use-analyse-jd";
import { ResultsPanel } from "./result-pannel";

export function AnalyzerForm() {
  const [isPending, startTransition] = useTransition();

  const { data, mutate } = useAnalyseJd();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AnalyzeFormValues>({
    resolver: zodResolver(analyzeFormSchema),
    defaultValues: { jobDescription: "", seniority: "" },
  });

  const onSubmit = (data: AnalyzeFormValues) => {
    startTransition(async () => {
      mutate(data);
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
        aria-label="Job description analyzer"
      >
        <ControlledTextAreaField
          label="Job Description"
          placeholder="Paste the full job description here…"
          error={errors.jobDescription}
          register={register("jobDescription")}
        />

        <ControlledSelectField
          label="Seniority"
          options={seniorityOptionsList}
          error={errors.seniority}
          register={register("seniority")}
        />
        <SubmitButton
          isPending={isPending}
          disabled={!!errors.jobDescription}
        />
      </form>
      {data && <ResultsPanel result={data} />}
    </div>
  );
}

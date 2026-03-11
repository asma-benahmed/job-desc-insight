import { AnalyzeFormValues } from "@/lib/schemas/analyzeForm.schema";
import service from "@/service";
import { useMutation } from "@tanstack/react-query";

export async function analyzeJobDescription(payload: AnalyzeFormValues) {
  const filteredPayload = { ...payload };
  // Remove seniority if it’s an empty string
  if (filteredPayload.seniority === "") {
    delete filteredPayload.seniority;
  }
  const { data } = await service.post("/analyze", filteredPayload);
  return data;
}
export const useAnalyseJd = () => {
  return useMutation({
    mutationFn: analyzeJobDescription,
    onError: (err) => {
      console.error("Analysis error:", err);
    },
  });
};

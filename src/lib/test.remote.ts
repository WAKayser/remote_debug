import { prerender } from "$app/server";

export const prerender_test = prerender(async () => {
  // sleep
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return "THIS IS A TEST.";
});

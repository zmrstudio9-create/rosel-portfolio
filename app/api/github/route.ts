import { NextResponse } from "next/server";
import { fetchGitHubRepos } from "@/lib/github";

export async function GET() {
  const result = await fetchGitHubRepos();
  return NextResponse.json(result);
}

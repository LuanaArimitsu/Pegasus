"use server";

import type { Route } from "next";
import { redirect } from "next/navigation";
import { integrationStatus } from "@/lib/env";
import { logEvent } from "@/lib/logger";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function buildErrorRedirect(message: string) {
  return `/sign-in?error=${encodeURIComponent(message)}` as Route;
}

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!integrationStatus.supabase) {
    redirect(buildErrorRedirect("Supabase ainda nao configurado."));
  }

  if (!email || !password) {
    redirect(buildErrorRedirect("Informe email e senha."));
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    logEvent("warn", "auth.sign_in_failed", {
      email,
      message: error.message,
    });

    redirect(buildErrorRedirect(error.message));
  }

  logEvent("info", "auth.sign_in_success", { email });
  redirect("/dashboard");
}

export async function signOutAction() {
  if (integrationStatus.supabase) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }

  redirect("/");
}

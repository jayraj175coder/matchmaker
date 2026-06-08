"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { HeartHandshake, Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/features/auth/auth-store";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "matchmaker@tdc.com", password: "password123" }
  });

  function onSubmit(values: FormValues) {
    const ok = login(values.email, values.password);
    if (!ok) {
      toast.error("Invalid credentials");
      return;
    }
    toast.success("Welcome back.");
    router.replace("/dashboard");
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[url('https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center lg:block">
        <div className="absolute inset-0 bg-slate-950/45" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-md bg-white/12 px-3 py-2 text-sm backdrop-blur">
              <HeartHandshake className="h-4 w-4" /> The Date Crew
            </div>
            <h1 className="text-5xl font-semibold tracking-normal">Premium matchmaking operations, beautifully organized.</h1>
            <p className="mt-5 text-lg text-white/82">Review clients, understand compatibility, and send thoughtful introductions from one CRM-grade workspace.</p>
          </motion.div>
        </div>
      </section>
      <section className="flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-primary text-primary-foreground">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <span className="font-semibold">The Date Crew</span>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Matchmaker Login</CardTitle>
              <p className="text-sm text-muted-foreground">Use matchmaker@tdc.com and password123</p>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                <label className="block space-y-2 text-sm font-medium">
                  Email
                  <span className="relative block">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9" {...register("email")} />
                  </span>
                  {errors.email ? <span className="text-xs text-red-600">{errors.email.message}</span> : null}
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  Password
                  <span className="relative block">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9" type="password" {...register("password")} />
                  </span>
                  {errors.password ? <span className="text-xs text-red-600">{errors.password.message}</span> : null}
                </label>
                <Button className="w-full" disabled={isSubmitting}>
                  Sign in
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </main>
  );
}

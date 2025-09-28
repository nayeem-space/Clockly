"use client";

import { updateUsername } from "@/actions/users";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import useFetch from "@/hooks/useFetch";
import { useUser } from "@clerk/nextjs";
import React, { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { BarLoader } from "react-spinners";

interface FormValues {
  username: string;
}

const Dashboard = () => {
  const { isLoaded, user } = useUser();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>();

  useEffect(() => {
    if (user?.username) {
      setValue("username", user.username);
    }
  }, [isLoaded, user, setValue]);

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Updated username:", data.username);
    fnUpdateUsername(data.username);
  };

  const {
    data,
    loading,
    error,
    fn: fnUpdateUsername,
  } = useFetch(updateUsername);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Welcome, {user?.firstName}</CardTitle>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Unique Link</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <div className="flex items-center gap-2">
                <span>
                  {typeof window !== "undefined" ? window.location.origin : ""}
                </span>
                <Input
                  {...register("username", {
                    required: "Username is required",
                    pattern: {
                      value: /^[a-zA-Z0-9_-]{5,20}$/,
                      message:
                        "Username must be 5-20 characters and contain only letters, numbers, underscores or hyphens",
                    },
                  })}
                  placeholder="username"
                />
              </div>
              {errors.username && (
                <p className="text-red-500">{errors.username.message}</p>
              )}
              {error && <p className="text-red-500">{error?.message}</p>}
            </div>
            {loading && (
              <BarLoader className="mb-4" width={"100%"} color="#35D7B7" />
            )}
            <Button type="submit">Update Username</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;

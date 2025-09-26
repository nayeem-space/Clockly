import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Calendar, Clock, LinkIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Feature = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

type Step = {
  step: string;
  description: string;
};

export default function Home() {
  const features: Feature[] = [
    {
      icon: Calendar,
      title: "Create Events",
      description: "Easily set up and customise your event types",
    },
    {
      icon: Clock,
      title: "Manage Availability",
      description: "Set your availability to make scheduling simple",
    },
    {
      icon: LinkIcon,
      title: "Custom Links",
      description: "Share your own personalised scheduling link",
    },
  ];

  const howItWorks: Step[] = [
    { step: "Sign Up", description: "Open your free Clockly account" },
    {
      step: "Set Availability",
      description: "Choose the times you are available for meetings",
    },
    {
      step: "Share Your Link",
      description: "Pass your scheduling link to clients or colleagues",
    },
    {
      step: "Get Booked",
      description: "Automatically receive confirmations for new appointments",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-24">
        <div className="lg:w-1/2">
          <h1 className="text-7xl font-extrabold pb-6 gradient-title">
            Simplify your Scheduling
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            Clokly helps you manage your time effectively, create events, set
            availability, and let others book time with you simply and
            seamlessly.
          </p>
          <Link href={"/dashboard"}>
            <Button size={"lg"} className="text-lg">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
        <div className="lg:w-1/2 flex justify-center">
          <div className="w-full max-w-md">
            <Image
              src="/poster.png"
              alt="Clockly poster"
              width={500}
              height={500}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div className="mb-24">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-600">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index}>
                <Icon className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
                <CardHeader>
                  <CardTitle className="text-center text-blue-500">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <div className="mb-24">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-600">
          How it works
        </h2>
        <div className="grid grid-cols-1 gap-8">
          {howItWorks.map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">
                  {index + 1}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">{step.step}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-blue-600 text-white rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Make Scheduling Simple?
        </h2>
        <p className="text-xl mb-6">
          Discover how simple scheduling can be with Clockly.
        </p>
        <Link href={"/dashboard"}>
          <Button size="lg" variant="secondary" className="text-blue-600">
            Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

// app/projects/page.tsx

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Project {
    title: string;
    description: string;
    status: "Ongoing" | "Upcoming" | "Completed";
    location: string;
    investment: string;
    image?: string;
}

const projectCategories: Record<string, Project[]> = {
    Flagship: [
        {
            title: "Noida International Airport (Jewar Airport)",
            description:
                "India’s largest upcoming international airport enhancing global connectivity and boosting trade, tourism, and employment.",
            status: "Ongoing",
            location: "Jewar, Gautam Buddh Nagar",
            investment: "₹29,560 Cr (Phase 1)",
            image: "/images/projects/airport.jpg",
        },
        {
            title: "Film City Project",
            description:
                "A world-class hub for film production, media, and entertainment to make NCR a global cinematic destination.",
            status: "Upcoming",
            location: "Sector 21, YEIDA",
            investment: "₹10,000 Cr (Estimated)",
            image: "/images/projects/filmcity.jpg",
        },
    ],
    Residential: [
        {
            title: "Integrated Townships",
            description:
                "Plotted developments, eco-friendly housing, and group housing projects for modern urban families.",
            status: "Ongoing",
            location: "Sectors 18, 20, 22D",
            investment: "₹5,000 Cr",
            image: "/images/projects/township.jpg",
        },
        {
            title: "Affordable Housing Schemes",
            description:
                "Inclusive and affordable homes ensuring growth for diverse income groups.",
            status: "Upcoming",
            location: "YEIDA Sectors 22E, 28",
            investment: "₹2,500 Cr",
            image: "/images/projects/affordable.jpg",
        },
    ],
    Commercial: [
        {
            title: "IT Parks & Data Centers",
            description:
                "Next-gen IT and data infrastructure attracting Fortune 500 companies and global enterprises.",
            status: "Ongoing",
            location: "Tech Zone, YEIDA",
            investment: "₹8,000 Cr",
            image: "/images/projects/datacenter.jpg",
        },
        {
            title: "Industrial Clusters",
            description:
                "MSME clusters and industrial hubs with plug-and-play facilities and robust transport connectivity.",
            status: "Ongoing",
            location: "Sector 29, YEIDA",
            investment: "₹6,500 Cr",
            image: "/images/projects/industrial.jpg",
        },
    ],
    Infrastructure: [
        {
            title: "Metro & High-Speed Rail",
            description:
                "Delhi–Jewar metro extension and high-speed rail projects improving regional connectivity.",
            status: "Upcoming",
            location: "YEIDA – NCR Corridor",
            investment: "₹12,000 Cr",
            image: "/images/projects/metro.jpg",
        },
        {
            title: "Expressways & Logistics Hubs",
            description:
                "Dedicated freight corridors, expressways, and logistics hubs to strengthen supply chains.",
            status: "Ongoing",
            location: "Yamuna Expressway Belt",
            investment: "₹15,000 Cr",
            image: "/images/projects/expressway.jpg",
        },
    ],
};

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] =
        useState<keyof typeof projectCategories>("Flagship");

    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    YEIDA Projects – Building the Future of NCR
                </h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Discover YEIDA’s landmark initiatives driving growth, innovation, and
                    sustainability. Explore projects across aviation, real estate,
                    industry, and infrastructure that are transforming NCR’s landscape.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center space-x-4 mb-10">
                {Object.keys(projectCategories).map((category) => (
                    <button
                        key={category}
                        onClick={() =>
                            setActiveCategory(category as keyof typeof projectCategories)
                        }
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeCategory === category
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-white text-gray-700 border hover:bg-gray-100"
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projectCategories[activeCategory].map((project, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
                            {project.image && (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-40 object-cover"
                                />
                            )}
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <CardTitle className="text-lg font-semibold">
                                        {project.title}
                                    </CardTitle>
                                    <Badge
                                        className={`${project.status === "Ongoing"
                                            ? "bg-green-500"
                                            : project.status === "Upcoming"
                                                ? "bg-yellow-500"
                                                : "bg-blue-500"
                                            } text-white`}
                                    >
                                        {project.status}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 text-sm mb-3">
                                    {project.description}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold">Location:</span>{" "}
                                    {project.location}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold">Investment:</span>{" "}
                                    {project.investment}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

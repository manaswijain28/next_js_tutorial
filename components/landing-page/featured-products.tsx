"use cache";
import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import { Button } from "../ui/button";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { getFeaturedProducts } from "@/lib/products/product-select";



// const featuredProducts = [
//     {
//         id: 1,
//         name: "ParityKit",
//         description: "A toolkit for creating parity products",
//         tags: ["SaaS", "Pricing", "Global"],
//         voteCount: 615,
//         isFeatured: true
//     },
//     {
//         id: 2,
//         name: "Modern Full Stack Next.js Course",
//         description: "Learn to build production-ready full stack apps with Next.js",
//         tags: ["Next.js", "Tailwind CSS", "Full Stack"],
//         voteCount: 124,
//         isFeatured: false
//     }
// ];

export default async function FeaturedProducts() {

    const featuredProducts = await getFeaturedProducts();
    return (

        <section className="py-20 bg-muted/20">
            <div className="wrapper">
                <div className="flex items-center justify-between mb-8">
                    <SectionHeader
                        title="Featured Today"
                        icon={StarIcon}
                        description="Top picks from the community this week"
                    >
                    </SectionHeader>

                    <Button
                        variant="outline"
                        asChild
                        className="hidden sm:flex"

                    >
                        <Link href="/explore">
                            View All <ArrowUpRightIcon></ArrowUpRightIcon>
                        </Link>
                    </Button>
                </div>

                {/* grid wrapper in global.css */}

                <div className="grid-wrapper">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product}
                        >

                        </ProductCard>
                    ))}


                </div>
            </div>
        </section>

    )
}

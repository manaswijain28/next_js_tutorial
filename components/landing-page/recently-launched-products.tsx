import { Calendar1Icon, RocketIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import ProductCard from "../products/product-card";
import EmptyState from "../common/empty-state";
import { getRecentlyLaunchedProducts } from "@/lib/products/product-select";


export default async function RecentlyLaunchedProducts() {

    const recentlyLaunchedProducts = await getRecentlyLaunchedProducts();

    return (
        <section className="py-20">
            <div className="wrapper">

                <div className="flex items-center justify-between mb-8">
                    <SectionHeader
                        title="Recently Launched"
                        icon={RocketIcon}
                        description="Discover the latest products from our community"

                    >

                    </SectionHeader>

                </div>

                {/* grid wrapper in global.css */}

                {
                    recentlyLaunchedProducts.length > 0 ? (
                        <div className="grid-wrapper">
                            {recentlyLaunchedProducts.map((product) => (
                                <ProductCard key={product.id} product={product}
                                >

                                </ProductCard>
                            ))}


                        </div>
                    ) : (
                        <EmptyState message="No products launched in the last week. Check back soon for new launches."
                            icon={Calendar1Icon}></EmptyState>
                    )
                }

            </div>

        </section>
    )
}

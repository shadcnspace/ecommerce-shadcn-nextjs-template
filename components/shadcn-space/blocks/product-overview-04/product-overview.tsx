"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, LayoutGrid, Minus, Plus, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCart } from "@/components/cart-context";
import { useWishlist } from "@/components/wishlist-context";

export interface ProductOverviewData {
    brand: string;
    title: string;
    rating: number;
    reviewCount: number;
    description: string;
    discount?: number;
    sizes: {
        name: string;
        price: number;
        outOfStock?: boolean;
    }[];
    images: {
        main: string;
        details: string[];
    };
    accordionInfo: {
        title: string;
        content: string;
    }[];
}

export interface ProductOverviewProps {
    product: ProductOverviewData;
}

export default function ProductOverview({
    product,
}: ProductOverviewProps) {
    const {
        brand,
        title,
        rating,
        reviewCount,
        description,
        discount,
        sizes,
        images,
        accordionInfo,
    } = product;
    const [quantity, setQuantity] = React.useState(1);
    const [selectedSize, setSelectedSize] = React.useState(sizes.find(s => !s.outOfStock) || sizes[0]);
    const [selectedImageIndex, setSelectedImageIndex] = React.useState<number | null>(null);
    const { addItem } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const router = useRouter();

    const galleryImages = React.useMemo(() => {
        const items = [{ src: images.main, label: "Main view" }];
        images.details.forEach((src, index) => {
            items.push({
                src,
                label: index === 0 ? "Detail view" : index === 1 ? "Studio view" : `View ${index + 2}`,
            });
        });
        return items;
    }, [images]);

    const activeImage = selectedImageIndex !== null ? galleryImages[selectedImageIndex] : null;

    const currentOriginalPrice = selectedSize.price;

    const isLiked = isInWishlist(title);

    const handleWishlist = () => {
        toggleWishlist({
            id: title,
            name: title,
            price: currentOriginalPrice,
            image: images.main,
            category: brand,
        });
    };

    const handleAddToCart = () => {
        addItem({
            id: title,
            name: title,
            price: currentOriginalPrice * (1 - (discount || 0) / 100),
            image: images.main,
            quantity: quantity,
        });
        toast.success(`${title} added to cart`, {
            description: `Quantity: ${quantity}`,
        });
    };

    const handleBuyNow = () => {
        addItem({
            id: title,
            name: title,
            price: currentOriginalPrice * (1 - (discount || 0) / 100),
            image: images.main,
            quantity: quantity,
        });
        router.push("/checkout");
    };

    const discountedPrice = React.useMemo(() => {
        if (discount !== undefined) {
            return currentOriginalPrice * (1 - discount / 100);
        }
        return currentOriginalPrice;
    }, [currentOriginalPrice, discount]);

    return (
        <section className="w-full bg-background">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
                <div className="grid grid-cols-1 items-start justify-center gap-6 lg:grid-cols-12">
                    {/* Image Gallery */}
                    <div className="lg:col-span-7">
                        {/* Desktop: Bento Grid <-> Single Focused Photo with Circular Transition */}
                        <div className="hidden md:block">
                            <div className="relative h-130 lg:h-145 w-full overflow-hidden rounded-xl">
                                <AnimatePresence mode="wait">
                                    {activeImage ? (
                                        <motion.div
                                            key={`single-${selectedImageIndex}`}
                                            initial={{ opacity: 0, scale: 0.9, clipPath: "circle(0% at 50% 50%)" }}
                                            animate={{ opacity: 1, scale: 1, clipPath: "circle(150% at 50% 50%)" }}
                                            exit={{ opacity: 0, scale: 0.9, clipPath: "circle(0% at 50% 50%)" }}
                                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                            className="bg-muted relative h-full w-full overflow-hidden rounded-xl"
                                        >
                                            <img
                                                src={activeImage.src}
                                                alt={`${title} - ${activeImage.label}`}
                                                className="size-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setSelectedImageIndex(null)}
                                                className="bg-background/85 text-foreground hover:bg-background border-border/50 absolute top-4 right-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-sm backdrop-blur-md transition-colors"
                                            >
                                                <LayoutGrid className="size-3.5" />
                                                All views
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="bento-grid"
                                            initial={{ opacity: 0, scale: 0.92, clipPath: "circle(0% at 50% 50%)" }}
                                            animate={{ opacity: 1, scale: 1, clipPath: "circle(150% at 50% 50%)" }}
                                            exit={{ opacity: 0, scale: 0.88, clipPath: "circle(0% at 50% 50%)" }}
                                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                            className="flex h-full flex-col gap-6 md:flex-row"
                                        >
                                            {/* Main Image */}
                                            <div className="bg-muted flex-1 overflow-hidden rounded-xl">
                                                <img
                                                    src={images.main}
                                                    alt={title}
                                                    className="size-full object-cover"
                                                />
                                            </div>
                                            {/* Side Images */}
                                            {images.details.length > 0 && (
                                                <div className="flex w-60 lg:w-67.5 flex-col gap-6">
                                                    {images.details.slice(0, 2).map((img, idx) => (
                                                        <div
                                                            key={idx}
                                                            onClick={() => setSelectedImageIndex(idx + 1)}
                                                            className="bg-muted flex-1 cursor-pointer overflow-hidden rounded-lg transition-opacity hover:opacity-90"
                                                        >
                                                            <img
                                                                src={img}
                                                                alt={`${title} detail ${idx + 1}`}
                                                                className="size-full object-cover"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Mobile: Focused Photo or Unified Slider (Below md breakpoint) */}
                        <div className="md:hidden">
                            {activeImage ? (
                                <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl bg-muted">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={`mobile-single-${selectedImageIndex}`}
                                            initial={{ opacity: 0, scale: 0.9, clipPath: "circle(0% at 50% 50%)" }}
                                            animate={{ opacity: 1, scale: 1, clipPath: "circle(150% at 50% 50%)" }}
                                            exit={{ opacity: 0, scale: 0.9, clipPath: "circle(0% at 50% 50%)" }}
                                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                            className="size-full"
                                        >
                                            <img
                                                src={activeImage.src}
                                                alt={`${title} - ${activeImage.label}`}
                                                className="size-full object-cover"
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedImageIndex(null)}
                                        className="bg-background/85 text-foreground border-border/50 absolute top-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-md"
                                    >
                                        <LayoutGrid className="size-3.5" />
                                        All views
                                    </button>
                                </div>
                            ) : (
                                <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
                                    {galleryImages.map((item, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => setSelectedImageIndex(idx)}
                                            className="bg-muted aspect-3/4 w-70 shrink-0 cursor-pointer overflow-hidden rounded-xl sm:w-87.5"
                                        >
                                            <img
                                                src={item.src}
                                                alt={`${title} ${item.label}`}
                                                className="size-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Thumbnail Selector Strip Under Product Grid */}
                        {galleryImages.length > 1 && (
                            <div className="scrollbar-hide mt-4 flex items-start gap-3 overflow-x-auto pb-1">
                                {galleryImages.map((item, idx) => {
                                    const isSelected =
                                        selectedImageIndex === idx ||
                                        (selectedImageIndex === null && idx === 0);
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() =>
                                                setSelectedImageIndex((prev) =>
                                                    prev === idx ? null : idx
                                                )
                                            }
                                            className="group flex shrink-0 cursor-pointer flex-col items-center gap-1.5 text-center focus:outline-none"
                                        >
                                            <div
                                                className={cn(
                                                    "bg-muted size-20 overflow-hidden rounded-xl border-2 transition-all duration-200 sm:size-22",
                                                    isSelected
                                                        ? "border-foreground shadow-sm"
                                                        : "border-transparent opacity-75 group-hover:border-border group-hover:opacity-100"
                                                )}
                                            >
                                                <img
                                                    src={item.src}
                                                    alt={`${title} ${item.label}`}
                                                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>
                                            <span
                                                className={cn(
                                                    "text-xs transition-colors",
                                                    isSelected
                                                        ? "font-medium text-foreground"
                                                        : "text-muted-foreground group-hover:text-foreground"
                                                )}
                                            >
                                                {item.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col gap-8 lg:col-span-5 lg:pl-6">
                        <div className="flex flex-col gap-5">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex flex-col gap-3">
                                    <span className="text-muted-foreground text-sm font-medium">
                                        {brand}
                                    </span>
                                    <h2 className="text-foreground text-3xl font-semibold leading-tight tracking-tight lg:text-4xl">
                                        {title}
                                    </h2>
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={cn(
                                                        "size-4",
                                                        i < Math.floor(rating)
                                                            ? "fill-orange-400 text-orange-400"
                                                            : "text-muted-foreground/30"
                                                    )}
                                                />
                                            ))}
                                            <span className="ml-1 text-base font-medium">
                                                {rating}
                                            </span>
                                        </div>
                                        <span className="text-foreground text-sm font-medium">
                                            {reviewCount} reviews
                                        </span>
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="size-10 shrink-0 rounded-full border-border cursor-pointer"
                                    onClick={handleWishlist}
                                >
                                    <Heart
                                        className={cn(
                                            "size-4 transition-colors",
                                            isLiked && "fill-destructive text-destructive"
                                        )}
                                    />
                                </Button>
                            </div>

                            <p className="text-muted-foreground text-base leading-relaxed">
                                {description}
                            </p>

                            <div className="flex items-center gap-4 py-1">
                                <span className="text-3xl font-semibold">
                                    ${discountedPrice.toFixed(2)}
                                </span>
                                {discount !== undefined && (
                                    <>
                                        <span className="text-muted-foreground text-xl font-semibold line-through opacity-40">
                                            ${currentOriginalPrice.toFixed(2)}
                                        </span>
                                        <Badge
                                            variant="secondary"
                                            className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-none rounded-full px-3 py-0.5 text-sm"
                                        >
                                            {discount}% Off
                                        </Badge>
                                    </>
                                )}
                            </div>

                            {sizes && sizes.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {sizes.map((size) => (
                                        <Button
                                            key={size.name}
                                            variant={selectedSize.name === size.name ? "default" : "outline"}
                                            size="sm"
                                            disabled={size.outOfStock}
                                            onClick={() => setSelectedSize(size)}
                                            className={cn(
                                                "h-8 rounded-lg px-4 text-sm font-medium transition-all shadow-none",
                                                selectedSize.name === size.name ? "cursor-default" : "cursor-pointer",
                                                selectedSize.name !== size.name && "border-border",
                                                size.outOfStock && "opacity-50 cursor-not-allowed!"
                                            )}
                                        >
                                            {size.name}
                                        </Button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Separator className="bg-border" />

                        <div className="flex flex-col gap-5">
                            <div className="flex gap-4">
                                <div className="border-border bg-background flex h-12 items-center overflow-hidden rounded-full border shadow-xs">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="hover:bg-muted h-full shrink-0 rounded-none px-4 cursor-pointer"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    >
                                        <Minus className="size-4" />
                                    </Button>
                                    <div className="border-border flex h-full min-w-14 items-center justify-center border-x text-sm font-medium">
                                        {quantity.toString().padStart(2, "0")}
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="hover:bg-muted h-full shrink-0 rounded-none px-4 cursor-pointer"
                                        onClick={() => setQuantity(quantity + 1)}
                                    >
                                        <Plus className="size-4" />
                                    </Button>
                                </div>
                                <Button
                                    variant="outline"
                                    className="border-border hover:bg-muted/50 flex-1 rounded-full h-12 font-medium cursor-pointer dark:bg-background shadow-xs"
                                    size="lg"
                                    onClick={handleAddToCart}
                                >
                                    Add to cart
                                </Button>
                            </div>
                            <Button
                                className="w-full rounded-full h-12 font-medium cursor-pointer hover:bg-primary/80"
                                size="lg"
                                onClick={handleBuyNow}
                            >
                                Buy at ${(discountedPrice * quantity).toFixed(2)}
                            </Button>
                        </div>

                        <div className="flex flex-col pt-2">
                            <Accordion className="w-full">
                                {accordionInfo.map((item, index) => (
                                    <React.Fragment key={index}>
                                        <Separator className="bg-border" />
                                        <AccordionItem value={`item-${index}`} className="border-none">
                                            <AccordionTrigger className="group/trigger py-4 text-base font-normal hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                                                <div className="flex w-full items-center justify-between">
                                                    <span>{item.title}</span>
                                                    <Plus className="size-4 shrink-0 transition-transform duration-500 ease-in-out group-aria-expanded/trigger:rotate-45" />
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="text-muted-foreground pb-6">
                                                {item.content}
                                            </AccordionContent>
                                        </AccordionItem>
                                    </React.Fragment>
                                ))}
                            </Accordion>
                            <Separator className="bg-border" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

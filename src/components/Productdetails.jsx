import React, { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import CTA from "./CTA";
import ScrollReveal from "./ScrollReveal";
import { fetchJson } from "../lib/api";
import Loader from "./Loader";
import { productImageUrl, getDummyFallbackImage } from "../lib/productImage";

const METAL_OPTIONS = [
  {
    id: "white-gold",
    name: "White Gold",
    color: "#E2E6E9",
    border: "#CBD5E1",
  },
  {
    id: "yellow-gold",
    name: "Yellow Gold",
    color: "#ECC88B",
    border: "#E5BE78",
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    color: "#F0BFAB",
    border: "#E5ADA0",
  },
  {
    id: "pt950",
    name: "PT950",
    color: "#DFE4E8",
    border: "#CBD5E1",
  },
];

const KARAT_OPTIONS = [
  { id: "9kt", label: "9KT" },
  { id: "14kt", label: "14KT" },
  { id: "18kt", label: "18KT" },
];

function Productdetails({ setInquiryState }) {
  const { slug } = useParams();
  const [activeIndex, setActiveIndex] = useState(0);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedColor, setSelectedColor] = useState("white-gold");
  const [selectedKarat, setSelectedKarat] = useState("18kt");
  const scrollRef = useRef(null);

  const handleKaratSelect = (karatId) => {
    setSelectedKarat(karatId);
    if (selectedColor === "pt950") {
      setSelectedColor("white-gold");
    }
  };

  const scrollThumbnails = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    setActiveIndex(0);
    setLoading(true);
    fetchJson(`/api/products/${slug}`)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <Loader isLoading={true} />;
  if (error)
    return (
      <div className="py-20 text-center text-xl text-red-500">{error}</div>
    );
  if (!product)
    return <div className="py-20 text-center text-xl">Product not found.</div>;

  const fallbackDummyImg = getDummyFallbackImage(
    product.category?.parent?.slug || product.category?.slug,
  );

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [{ imageUrl: fallbackDummyImg }];

  const productDetails =
    product.productDetails ||
    product.specifications?.productDetails ||
    (product.specifications?.productInformation
      ? {
          productInformation: product.specifications.productInformation,
          accentStones: product.specifications.accentStones,
        }
      : null) ||
    (product.variants?.[0]?.specifications
      ? (() => {
          try {
            const s =
              typeof product.variants[0].specifications === "string"
                ? JSON.parse(product.variants[0].specifications)
                : product.variants[0].specifications;
            return (
              s.productDetails ||
              (s.productInformation
                ? {
                    productInformation: s.productInformation,
                    accentStones: s.accentStones,
                  }
                : null)
            );
          } catch {
            return null;
          }
        })()
      : null);

  // Assemble product information (excluding Product Name & Category)
  const isExcludedKey = (k) => {
    const lower = String(k).trim().toLowerCase();
    return (
      lower === "product name" ||
      lower === "productname" ||
      lower === "category"
    );
  };

  const rawProdInfo = productDetails?.productInformation || {};
  const prodInfoEntries = [];

  Object.entries(rawProdInfo).forEach(([key, val]) => {
    if (isExcludedKey(key)) return;
    prodInfoEntries.push([key, val]);
  });

  const rawAccentStones = productDetails?.accentStones || {};
  const accentEntries = Object.entries(rawAccentStones).filter(
    ([k]) => !isExcludedKey(k),
  );

  const productDisplayName =
    productDetails?.productInformation?.["Product Name"] ||
    productDetails?.productInformation?.["ProductName"] ||
    product.name;

  const parentCategory = product.category?.parent;
  const currentCategory = parentCategory || product.category;
  const currentSubCategory = parentCategory ? product.category : null;

  const activeMetalOption = METAL_OPTIONS.find((m) => m.id === selectedColor);
  const selectedMetalLabel =
    selectedColor === "pt950"
      ? "Platinum (pt950)"
      : `${selectedKarat.toUpperCase()} ${activeMetalOption?.name || "White Gold"}`;

  const openProductInquiry = () => {
    setInquiryState({
      isOpen: true,
      type: "product",
      product: {
        ...product,
        selectedMetal: selectedMetalLabel,
      },
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="container mx-auto px-6 2xl:py-14 py-5">
        {/* Breadcrumb */}
        <div className="text-[11px] 2xl:text-[15px] md:text-[13px] text-[#7A7A7A] 2xl:mb-6 xl:mb-5 lg:mb-4 mb-4 uppercase font-medium flex flex-wrap items-center italic">
          <Link to="/" className="hover:text-black transition-colors">
            HOME
          </Link>
          <span className="mx-2 text-gray-300">|</span>
          <Link
            to={`/category/${currentCategory?.slug || "rings"}`}
            className="hover:text-black transition-colors"
          >
            {currentCategory?.name?.toUpperCase() || "CATEGORY"}
          </Link>
          {currentSubCategory && (
            <>
              <span className="mx-2 text-gray-300">|</span>
              <Link
                to={`/category/${currentCategory?.slug}?subCategory=${currentSubCategory.slug}`}
                className="hover:text-[#12798C] transition-colors"
              >
                {currentSubCategory.name?.toUpperCase()}
              </Link>
            </>
          )}
          <span className="mx-2 text-gray-300">|</span>
          <span className="text-[#3D3D3D]">{productDisplayName}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <ScrollReveal
            animation="fade-up"
            duration={900}
            delay={150}
            className="2xl:w-[785px] xl:w-[785px] lg:w-[765px] md:w-[720px] w-full flex flex-col"
          >
            <div className="w-full 2xl:h-[600px] xl:h-[655px] lg:h-[465px] md:h-[495px] h-[260px] flex items-center justify-center overflow-hidden md:mb-8 mb-5">
              <img
                src={
                  images[activeIndex]?.imageUrl
                    ? productImageUrl(images[activeIndex].imageUrl)
                    : fallbackDummyImg
                }
                alt="Main product view"
                onError={(e) => {
                  if (e.currentTarget.getAttribute("src") !== fallbackDummyImg) {
                    e.currentTarget.src = fallbackDummyImg;
                  }
                }}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>

            <div className="relative flex items-center group">
              {images.length > 5 && (
                <button
                  onClick={() => scrollThumbnails("left")}
                  className="btn-icon-hover absolute left-0 z-10 bg-white/90 hover:bg-[#0C758C] hover:text-white shadow-md p-1.5 rounded-full -ml-3 flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-gray-100 cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
              )}

              <div
                ref={scrollRef}
                className="flex lg:gap-5 md:gap-3 gap-2 overflow-x-auto pb-2 scroll-smooth w-full"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <style>{`.overflow-x-auto::-webkit-scrollbar { display: none; }`}</style>
                {images.map((item, index) => (
                  <div
                    key={index}
                    className={`flex-shrink-0 xl:w-[15%] lg:w-[18%] w-[16%] cursor-pointer transition-all duration-300 border ${activeIndex === index ? "border-[#3D3D3D] shadow-sm" : "border-transparent hover:border-gray-300"}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <img
                      src={
                        item.imageUrl
                          ? productImageUrl(item.imageUrl)
                          : fallbackDummyImg
                      }
                      alt={`Thumbnail ${index + 1}`}
                      onError={(e) => {
                        if (
                          e.currentTarget.getAttribute("src") !==
                          fallbackDummyImg
                        ) {
                          e.currentTarget.src = fallbackDummyImg;
                        }
                      }}
                      className="w-full 2xl:h-[134px] xl:h-[110px] md:h-[105px] h-[56px] object-cover"
                    />
                  </div>
                ))}
              </div>

              {images.length > 5 && (
                <button
                  onClick={() => scrollThumbnails("right")}
                  className="btn-icon-hover absolute right-0 z-10 bg-white/90 hover:bg-[#0C758C] hover:text-white shadow-md p-1.5 rounded-full -mr-3 flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-gray-100 cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal
            animation="fade-up"
            duration={900}
            delay={150}
            className="w-full lg:w-[582px] flex flex-col"
          >
            {/* Product Title */}
            <h1 className="text-[32px] md:text-[38px] xl:text-[36px] font-bellefair text-[#12798C] mb-1">
              {productDisplayName}
            </h1>
            {(product.sku || product.slug) && (
              <p className="text-[13px] md:text-[14px] 2xl:text-[15px] text-gray-500 font-medium tracking-wider uppercase mb-4">
                {product.sku || product.slug?.toUpperCase()}
              </p>
            )}

            {/* Metal Selection Section */}
            <div className="mb-4 p-3.5 sm:p-4 bg-[#FBFBFB] border border-gray-200/80 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[12px] 2xl:text-[14px] font-medium text-gray-500 uppercase tracking-wider">
                  Metal:
                </span>
              </div>

              {/* Circular Metal Swatches */}
              <div className="flex items-center gap-4 sm:gap-6 pt-1">
                {METAL_OPTIONS.map((metal) => {
                  const isSelected = selectedColor === metal.id;

                  return (
                    <button
                      key={metal.id}
                      type="button"
                      onClick={() => setSelectedColor(metal.id)}
                      className="group flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer"
                      title={metal.name}
                    >
                      <div
                        className={`w-[30px] h-[30px] rounded-full border transition-all duration-200 ${
                          isSelected
                            ? "ring-1 ring-[#12798C] ring-offset-2 scale-105 shadow-xs"
                            : "hover:scale-105 hover:shadow-xs border-gray-300 opacity-85 hover:opacity-100"
                        }`}
                        style={{
                          backgroundColor: metal.color,
                          borderColor: metal.border,
                        }}
                      />
                      <span
                        className={`text-[11px] sm:text-[12px] tracking-tight transition-colors whitespace-nowrap ${
                          isSelected
                            ? "text-[#12798C] font-semibold"
                            : "text-gray-500 group-hover:text-gray-800"
                        }`}
                      >
                        {metal.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Karat Tabs at bottom - hidden when PT950 is selected */}
              {selectedColor !== "pt950" && (
                <div className="mt-4 pt-3.5 border-t border-gray-200/70">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    {KARAT_OPTIONS.map((k) => {
                      const isSelected = selectedKarat === k.id;
                      return (
                        <button
                          key={k.id}
                          type="button"
                          onClick={() => handleKaratSelect(k.id)}
                          className={`min-w-[64px] sm:min-w-[76px] px-3.5 py-1.5 sm:px-4 sm:py-2 text-[12px] sm:text-[13px] tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm active:scale-95 cursor-pointer text-center border ${
                            isSelected
                              ? "border-[#12798C] text-[#12798C] bg-[#12798C]/5 font-semibold"
                              : "border-gray-200 text-gray-400 bg-white hover:border-[#12798C]/50 hover:text-[#12798C] font-normal"
                          }`}
                        >
                          {k.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Selected Metal Normal Button above Inquiry */}
            <button
              type="button"
              onClick={openProductInquiry}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-white border border-gray-300 hover:border-[#12798C] text-[#12798C] px-5 py-2.5 sm:py-3 rounded-md text-[14px] sm:text-[15px] 2xl:text-[16px] font-semibold tracking-wide transition-colors duration-200 mb-3.5 cursor-pointer"
            >
              <span
                className="w-3.5 h-3.5 rounded-full border shrink-0"
                style={{
                  backgroundColor: activeMetalOption?.color || "#E2E6E9",
                  borderColor: activeMetalOption?.border || "#CBD5E1",
                }}
              />
              <span>{selectedMetalLabel}</span>
            </button>

            {/* Inquiry Button */}
            <button
              onClick={openProductInquiry}
              className="btn-luxury w-full bg-[#1A1A1A] text-white py-3.5 xl:py-4 text-[16px] 2xl:text-[20px] font-medium hover:bg-[#12798C] 2xl:mb-8 xl:mb-6 mb-6 cursor-pointer tracking-wider uppercase"
            >
              Inquiry
            </button>

            {/* Product Specifications Section - Only shown when sheet details exist */}
            {productDetails &&
              (prodInfoEntries.length > 0 || accentEntries.length > 0) && (
                <>
                  <div className="py-4 my-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                      {/* Left Column: Product Information */}
                      {prodInfoEntries.length > 0 && (
                        <div>
                          <h4 className="text-[15px] 2xl:text-[16px] font-bold text-[#1A1A1A] mb-3">
                            Product Information:
                          </h4>
                          <div className="space-y-2 text-[14px] 2xl:text-[15px]">
                            {prodInfoEntries.map(([key, val]) => {
                              const isTotalWeight = key
                                .toLowerCase()
                                .includes("total weight");
                              return (
                                <div key={key} className="text-[#1A1A1A]">
                                  <span className="font-normal text-[#1A1A1A]">
                                    {key}:
                                  </span>{" "}
                                  <span
                                    className={
                                      isTotalWeight
                                        ? "font-bold text-[#1A1A1A]"
                                        : "text-[#333333]"
                                    }
                                  >
                                    {val}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Right Column: Accent stones */}
                      {accentEntries.length > 0 && (
                        <div>
                          <h4 className="text-[15px] 2xl:text-[16px] font-bold text-[#1A1A1A] mb-3">
                            Accent stones:
                          </h4>
                          <div className="space-y-2 text-[14px] 2xl:text-[15px]">
                            {accentEntries.map(([key, val]) => {
                              const isTotalWeight = key
                                .toLowerCase()
                                .includes("total weight");
                              return (
                                <div key={key} className="text-[#1A1A1A]">
                                  <span className="font-normal text-[#1A1A1A]">
                                    {key}:
                                  </span>{" "}
                                  <span
                                    className={
                                      isTotalWeight
                                        ? "font-bold text-[#12798C]"
                                        : "text-[#333333]"
                                    }
                                  >
                                    {val}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-[#7A7A7A] text-[12px] md:text-[13px] 2xl:text-[15px] font-light mt-2 italic">
                    Please note weights, gem colours and sizes are approximate
                    and may vary slightly.
                  </p>
                </>
              )}
          </ScrollReveal>
        </div>
      </div>

      {/* CTA */}
      <CTA />
    </div>
  );
}

export default Productdetails;

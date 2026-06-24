import PageHeader from "../page-header";
import Banner from "@/public/page-banner/page-banner2.png";
import { IProduct } from "@/interfaces";
    import { ZoomableImage } from "./zoom-image";
import BookNowForm from "./book-now-form";
      import { Button } from "../ui/button";

export default function ProductDetails({ product }: { product: IProduct }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader image={Banner} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 p-6 md:p-10 lg:p-12">
          {/* Grid Container */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-8">
              <div className="rounded-xl overflow-hidden">
                <ZoomableImage src={product.thumbnail1} alt={product.name} />
              </div>

              {product.left_description && (
                <div
                  className="text-gray-700 leading-relaxed font-twcen text-xl"
                  dangerouslySetInnerHTML={{
                    __html: product.left_description,
                  }}
                />
              )}

              {product.thumbnail3 && (
                <div className="rounded-xl overflow-hidden mt-4">
                  <ZoomableImage
                    src={product.thumbnail3}
                    alt={`${product.name} detail view`}
                  />
                </div>
              )}
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-8">
              <div className="border-b border-gray-100 pb-6">
                <h1 className="text-4xl md:text-5xl text-gray-900 font-light tracking-tight mb-3">
                  {product.name}
                </h1>
                <p className="text-lg font-serif italic text-gray-500">
                  Design No. {product.design_number}
                </p>
              </div>

              {product.top_description && (
                <div
                  className="text-gray-700 leading-relaxed font-twcen text-xl"
                  dangerouslySetInnerHTML={{
                    __html: product.top_description,
                  }}
                />
              )}

              {product.thumbnail2 && (
                <div className="rounded-xl overflow-hidden my-2">
                  <ZoomableImage
                    src={product.thumbnail2}
                    alt={`${product.name} perspective view`}
                  />
                </div>
              )}

              {product.bottom_description && (
                <div
                  className="text-gray-700 leading-relaxed font-twcen text-xl"
                  dangerouslySetInnerHTML={{
                    __html: product.bottom_description,
                  }}
                />
              )}

              {/* CTA Section */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 p-6 rounded-xl">
                  <div className="text-center sm:text-left">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Interested in this design?
                    </h3>
                    <p className="text-gray-500 text-sm">
                      Book a consultation or place an order today.
                    </p>
                  </div>
                  <BookNowForm productName={product.name}>
                    <Button className="w-full sm:w-auto px-8 py-6 text-lg font-medium text-white bg-primary hover:bg-primary/90 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                      Order Now
                    </Button>
                  </BookNowForm>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

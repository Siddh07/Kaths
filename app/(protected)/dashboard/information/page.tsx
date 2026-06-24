import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function InformationPage() {
  const imageSpecs = [
    {
      category: "Slider Section",
      items: [{ name: "Homepage Slider", size: "2020 x 920px", format: "PNG/JPG/WebP", maxSize: "500KB" }],
    },
    {
      category: "Product Images",
      items: [{ name: "Product Image", size: "500 x 500px", format: "PNG/JPG/WebP", maxSize: "500KB" }],
    },
    {
      category: "Page Banners",
      items: [
        { name: "About Us Banner", size: "1385 x 370px", format: "PNG/JPG/WebP", maxSize: "500KB" },
        { name: "Contact Page Banner", size: "1385 x 370px", format: "PNG/JPG/WebP", maxSize: "500KB" },
        { name: "Other Page Banner", size: "1385 x 370px", format: "PNG/JPG/WebP", maxSize: "500KB" },
      ],
    },
    {
      category: "Blog & Content",
      items: [
        { name: "Blog  Image", size: "1200 x 700px", format: "PNG/JPG/WebP", maxSize: "500KB" },
      ],
    },
    {
      category: "Category",
      items: [{ name: "Category Image", size: "500 x 500px", format: "PNG/JPG/WebP", maxSize: "500KB" }],
    },

    {
      category: "Section Images",
      items: [{ name: "Section Image", size: "1050 x 600px", format: "PNG/JPG/WebP", maxSize: "500KB" }],
    },

    {
      category: "Other Square Images",
      items: [{ name: "Other Square Image", size: "1200 x 1200px", format: "PNG/JPG/WebP", maxSize: "500KB" }],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="w-full mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Image Size Guidelines</h1>
          <p className="text-gray-600">Recommended specifications for website images</p>
        </div>

        <div className="space-y-6">
          {imageSpecs.map((section, index) => (
            <Card key={index}>
              <CardHeader className="bg-gray-900 text-white">
                <CardTitle className="text-lg">{section.category}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="text-left p-4 font-medium">Image Type</th>
                        <th className="text-left p-4 font-medium">Size</th>
                        <th className="text-left p-4 font-medium">Format</th>
                        <th className="text-left p-4 font-medium">Max Size</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.items.map((item, itemIndex) => (
                        <tr
                          key={itemIndex}
                          className="border-b hover:bg-gray-50">
                          <td className="p-4 font-medium">{item.name}</td>
                          <td className="p-4 font-mono text-sm">{item.size}</td>
                          <td className="p-4">
                            <Badge variant="secondary">{item.format}</Badge>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{item.maxSize}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

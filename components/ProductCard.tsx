import { Star, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "./ui/button"

type Product = {
  title: string
  link: string
  source: string
  price: string
  imageUrl: string
  rating: number
  ratingCount: number
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={product.link} target="_blank" rel="noopener noreferrer">
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer p-0">
        <CardContent className="p-0 flex flex-row items-start">
          {/* Image Container - Small Fixed Size */}
          <div className="relative w-30 h-33 flex-shrink-0 bg-muted overflow-hidden">
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={product.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-1 right-1 bg-primary text-primary-foreground px-2 py-0.5 rounded-full text-xs font-medium">
              {product.source}
            </div>
          </div>

          {/* Content Container */}
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-foreground line-clamp-2 mb-2 text-sm">{product.title}</h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-foreground">{product.rating?.toFixed(1)}</span>
                </div>
                <span className="text-xs text-muted-foreground">({product.ratingCount?.toLocaleString()})</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div className="font-bold text-lg text-primary">{product?.price}</div>
              <Button className="cursor-pointer">Buy Now</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

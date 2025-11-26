import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ProductCard from "./ProductCard"
import { sortProductsByPrice } from "@/lib/sort"


type Product = {
  title: string
  link: string
  source: string
  price: string
  imageUrl: string
  rating: number
  ratingCount: number
}

type Group = {
  groupId: string
  items: Product[]
}

interface GroupsViewProps {
  groups: Group[]
}

export default function GroupsView({ groups }: GroupsViewProps) {
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <div key={group.groupId}>
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Group: {group.groupId}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortProductsByPrice(group.items).map((product:Product, idx:number) => (
                  <ProductCard key={idx} product={product} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
